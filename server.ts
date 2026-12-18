import 'dotenv/config';
import crypto from 'node:crypto';
import dns from 'node:dns/promises';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const UPLOADS_DIR = path.resolve(__dirname, 'uploads');
const DIST_DIR = path.resolve(__dirname, 'dist');
const BOOTSTRAP_ADMIN_EMAIL = 'racmanfiles1@gmail.com';

const ALLOWED_FB_HOSTS = new Set([
  'facebook.com',
  'www.facebook.com',
  'm.facebook.com',
  'web.facebook.com',
  'mbasic.facebook.com',
]);

const FILENAME_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|png|webp)$/;

if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

interface FirebaseAppletConfig {
  projectId: string;
  firestoreDatabaseId?: string;
}

function loadFirebaseConfig(): FirebaseAppletConfig | null {
  try {
    const configPath = path.resolve(__dirname, 'firebase-applet-config.json');
    if (!fs.existsSync(configPath)) return null;
    const raw = fs.readFileSync(configPath, 'utf8');
    const parsed = JSON.parse(raw) as Partial<FirebaseAppletConfig>;
    if (!parsed.projectId) return null;
    return {
      projectId: parsed.projectId,
      firestoreDatabaseId: parsed.firestoreDatabaseId,
    };
  } catch {
    return null;
  }
}

const firebaseConfig = loadFirebaseConfig();

// Cache Google's public x509 certificates for verifying Firebase ID tokens without firebase-admin IAM.
let cachedCerts: Record<string, string> | null = null;
let certsExpiresAt = 0;

async function getFirebasePublicCerts(): Promise<Record<string, string>> {
  const now = Date.now();
  if (cachedCerts && now < certsExpiresAt) {
    return cachedCerts;
  }
  const resp = await fetch(
    'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com',
    { signal: AbortSignal.timeout(5000) }
  );
  if (!resp.ok) {
    throw new Error('Unable to fetch token signing certificates.');
  }
  const cacheControl = resp.headers.get('cache-control') || '';
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/);
  const maxAgeSec = maxAgeMatch ? Number(maxAgeMatch[1]) : 3600;
  const certs = (await resp.json()) as Record<string, string>;
  cachedCerts = certs;
  certsExpiresAt = now + Math.max(300, Math.min(maxAgeSec, 86400)) * 1000;
  return certs;
}

interface VerifiedFirebaseUser {
  uid: string;
  email: string;
  emailVerified: boolean;
  role: 'super_admin' | 'pastor' | 'editor';
}

function base64UrlDecode(segment: string): Buffer {
  const normalized = segment.replace(/-/g, '+').replace(/_/g, '/');
  const pad = normalized.length % 4 === 0 ? '' : '='.repeat(4 - (normalized.length % 4));
  return Buffer.from(normalized + pad, 'base64');
}

async function verifyFirebaseIdToken(token: string): Promise<{ uid: string; email: string; emailVerified: boolean } | null> {
  if (!firebaseConfig) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [headerB64, payloadB64, sigB64] = parts;
  let header: { alg?: string; kid?: string };
  let payload: {
    aud?: string;
    iss?: string;
    sub?: string;
    exp?: number;
    iat?: number;
    email?: string;
    email_verified?: boolean;
  };
  try {
    header = JSON.parse(base64UrlDecode(headerB64).toString('utf8')) as { alg?: string; kid?: string };
    payload = JSON.parse(base64UrlDecode(payloadB64).toString('utf8')) as typeof payload;
  } catch {
    return null;
  }
  if (header.alg !== 'RS256' || typeof header.kid !== 'string' || !header.kid) {
    return null;
  }
  const nowSec = Math.floor(Date.now() / 1000);
  const expectedIssuer = `https://securetoken.google.com/${firebaseConfig.projectId}`;
  if (
    payload.aud !== firebaseConfig.projectId ||
    payload.iss !== expectedIssuer ||
    typeof payload.sub !== 'string' ||
    !payload.sub ||
    typeof payload.exp !== 'number' ||
    payload.exp <= nowSec ||
    typeof payload.iat !== 'number' ||
    payload.iat > nowSec + 300
  ) {
    return null;
  }

  const certs = await getFirebasePublicCerts();
  const cert = certs[header.kid];
  if (!cert) return null;

  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(`${headerB64}.${payloadB64}`);
  verifier.end();
  const signature = base64UrlDecode(sigB64);
  if (!verifier.verify(cert, signature)) {
    return null;
  }

  return {
    uid: payload.sub,
    email: typeof payload.email === 'string' ? payload.email : '',
    emailVerified: payload.email_verified === true,
  };
}

async function resolveAdminRole(
  uid: string,
  email: string,
  emailVerified: boolean,
  idToken: string
): Promise<'super_admin' | 'pastor' | 'editor' | null> {
  if (!emailVerified) return null;
  if (email.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL.toLowerCase()) {
    return 'super_admin';
  }
  if (!firebaseConfig) return null;
  const dbId = firebaseConfig.firestoreDatabaseId || '(default)';
  const docUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(firebaseConfig.projectId)}/databases/${encodeURIComponent(dbId)}/documents/admins/${encodeURIComponent(uid)}`;
  try {
    const resp = await fetch(docUrl, {
      headers: { Authorization: `Bearer ${idToken}` },
      signal: AbortSignal.timeout(5000),
    });
    if (!resp.ok) return null;
    const data = (await resp.json()) as { fields?: { role?: { stringValue?: string } } };
    const role = data.fields?.role?.stringValue;
    if (role === 'super_admin' || role === 'pastor' || role === 'editor') {
      return role;
    }
    return null;
  } catch {
    return null;
  }
}

interface AuthedRequest extends Request {
  adminUser?: VerifiedFirebaseUser;
}

async function requireAdmin(req: AuthedRequest, res: Response, next: NextFunction): Promise<void> {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Administrator sign-in required.' });
    return;
  }
  const token = authHeader.slice(7).trim();
  if (!token || token.length > 8192) {
    res.status(401).json({ error: 'Invalid authorization token.' });
    return;
  }
  try {
    const verified = await verifyFirebaseIdToken(token);
    if (!verified || !verified.emailVerified) {
      res.status(401).json({ error: 'Invalid or unverified session.' });
      return;
    }
    const role = await resolveAdminRole(verified.uid, verified.email, verified.emailVerified, token);
    if (!role) {
      res.status(403).json({ error: 'Your account does not have administrator permissions.' });
      return;
    }
    req.adminUser = { ...verified, role };
    next();
  } catch {
    res.status(401).json({ error: 'Could not verify administrator session.' });
  }
}

// Simple in-memory sliding-window rate limiter keyed by IP + bucket.
const rateBuckets = new Map<string, number[]>();

function createRateLimiter(bucket: string, maxRequests: number, windowMs: number) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const key = `${bucket}:${ip}`;
    const now = Date.now();
    const recent = (rateBuckets.get(key) || []).filter((ts) => now - ts < windowMs);
    if (recent.length >= maxRequests) {
      res.status(429).json({ error: 'Too many requests. Please wait a few minutes and try again.' });
      return;
    }
    recent.push(now);
    rateBuckets.set(key, recent);
    next();
  };
}

function getEmailConfig() {
  const host = (process.env.SMTP_HOST || '').trim();
  const port = Number(process.env.SMTP_PORT || '587');
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const user = (process.env.SMTP_USER || '').trim();
  const pass = (process.env.SMTP_PASS || '').trim();
  const from = (process.env.SMTP_FROM || user || 'noreply@sbcconverge.local').trim();
  const recipient = (process.env.CHURCH_NOTIFICATION_EMAIL || '').trim();
  const smtpConfigured = Boolean(host && user && pass);
  return { host, port, secure, user, pass, from, recipient, smtpConfigured };
}

function maskEmail(email: string): string | null {
  const parts = email.split('@');
  if (parts.length !== 2) return null;
  const [local, domain] = parts;
  if (local.length <= 2) return `*@${domain}`;
  return `${local[0]}${'*'.repeat(Math.min(local.length - 2, 6))}${local[local.length - 1]}@${domain}`;
}

function isPrivateOrReservedIp(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const parts = ip.split('.').map(Number);
    if (parts[0] === 10) return true;
    if (parts[0] === 127) return true;
    if (parts[0] === 0) return true;
    if (parts[0] === 169 && parts[1] === 254) return true;
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
    if (parts[0] === 192 && parts[1] === 168) return true;
    if (parts[0] === 100 && parts[1] >= 64 && parts[1] <= 127) return true;
    if (parts[0] >= 224) return true;
    return false;
  }
  const lower = ip.toLowerCase();
  if (lower === '::1' || lower === '::' || lower.startsWith('fc') || lower.startsWith('fd') || lower.startsWith('fe80')) {
    return true;
  }
  if (lower.startsWith('::ffff:')) {
    return isPrivateOrReservedIp(lower.slice(7));
  }
  return false;
}

async function assertSafeFacebookUrl(rawUrl: string): Promise<URL> {
  const parsed = new URL(rawUrl);
  if (parsed.protocol !== 'https:') {
    throw new Error('Only HTTPS Facebook URLs are allowed.');
  }
  const host = parsed.hostname.toLowerCase();
  if (!ALLOWED_FB_HOSTS.has(host)) {
    throw new Error('Only official facebook.com URLs are supported.');
  }
  if (parsed.username || parsed.password) {
    throw new Error('URL credentials are not allowed.');
  }
  const resolved = await dns.lookup(host, { all: true });
  if (!resolved.length || resolved.some((entry) => isPrivateOrReservedIp(entry.address))) {
    throw new Error('Target host could not be verified.');
  }
  return parsed;
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function detectImageExtension(buffer: Buffer): { ext: 'jpg' | 'png' | 'webp'; mime: string } | null {
  if (buffer.length < 12) return null;
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { ext: 'jpg', mime: 'image/jpeg' };
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { ext: 'png', mime: 'image/png' };
  }
  // WebP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return { ext: 'webp', mime: 'image/webp' };
  }
  return null;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);

  // Baseline security headers (keep iframe embedding allowed for AI Studio preview).
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  app.use(express.json({ limit: '4mb' }));

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Serve strictly verified uploaded images
  app.get('/uploads/:filename', (req, res) => {
    const filename = String(req.params.filename || '');
    if (!FILENAME_REGEX.test(filename)) {
      res.status(400).end();
      return;
    }
    const resolved = path.resolve(UPLOADS_DIR, filename);
    if (!resolved.startsWith(UPLOADS_DIR + path.sep) || !fs.existsSync(resolved)) {
      res.status(404).end();
      return;
    }
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.sendFile(resolved);
  });

  // Admin: check whether SMTP email forwarding is configured
  app.get('/api/config/email-status', requireAdmin, (_req, res) => {
    const cfg = getEmailConfig();
    res.json({
      smtpConfigured: cfg.smtpConfigured,
      recipientConfigured: Boolean(cfg.recipient),
      recipientMasked: cfg.recipient ? maskEmail(cfg.recipient) : null,
      requiredVars: ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'CHURCH_NOTIFICATION_EMAIL'],
    });
  });

  // Admin: upload compressed image (JPEG/PNG/WebP, max 2.5MB decoded)
  app.post('/api/media/upload', requireAdmin, async (req: AuthedRequest, res) => {
    const body = req.body as { dataUrl?: unknown };
    if (typeof body?.dataUrl !== 'string' || !body.dataUrl.startsWith('data:image/')) {
      res.status(400).json({ error: 'Please supply a valid image payload.' });
      return;
    }
    const commaIdx = body.dataUrl.indexOf(',');
    if (commaIdx === -1) {
      res.status(400).json({ error: 'Malformed image data.' });
      return;
    }
    const base64Part = body.dataUrl.slice(commaIdx + 1);
    const buffer = Buffer.from(base64Part, 'base64');
    if (buffer.length === 0 || buffer.length > 2.5 * 1024 * 1024) {
      res.status(413).json({ error: 'Image must be 2.5 MB or smaller after compression.' });
      return;
    }
    const detected = detectImageExtension(buffer);
    if (!detected) {
      res.status(400).json({ error: 'Only JPEG, PNG, and WebP images are supported.' });
      return;
    }
    const filename = `${crypto.randomUUID()}.${detected.ext}`;
    const targetPath = path.resolve(UPLOADS_DIR, filename);
    if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(400).json({ error: 'Invalid upload destination.' });
      return;
    }
    await fs.promises.writeFile(targetPath, buffer);
    res.status(201).json({
      url: `/uploads/${filename}`,
      filename,
      mime: detected.mime,
      bytes: buffer.length,
    });
  });

  // Admin: delete uploaded image
  app.delete('/api/media/:filename', requireAdmin, async (req: AuthedRequest, res) => {
    const filename = String(req.params.filename || '');
    if (!FILENAME_REGEX.test(filename)) {
      res.status(400).json({ error: 'Invalid filename.' });
      return;
    }
    const targetPath = path.resolve(UPLOADS_DIR, filename);
    if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(400).json({ error: 'Invalid file path.' });
      return;
    }
    if (fs.existsSync(targetPath)) {
      await fs.promises.unlink(targetPath);
    }
    res.json({ deleted: true });
  });

  // Admin: safely attempt to fetch OpenGraph image preview from an official Facebook URL
  app.post('/api/facebook-preview', requireAdmin, createRateLimiter('fb-preview', 20, 10 * 60 * 1000), async (req, res) => {
    const rawUrl = (req.body as { url?: unknown })?.url;
    if (typeof rawUrl !== 'string' || rawUrl.length > 500) {
      res.status(400).json({ error: 'Please provide a valid Facebook URL.' });
      return;
    }
    try {
      let currentUrl = await assertSafeFacebookUrl(rawUrl.trim());
      let html = '';
      for (let hop = 0; hop < 3; hop++) {
        const resp = await fetch(currentUrl.toString(), {
          redirect: 'manual',
          signal: AbortSignal.timeout(5000),
          headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; SBCConvergeSite/1.0)',
            Accept: 'text/html,application/xhtml+xml',
          },
        });
        if (resp.status >= 300 && resp.status < 400) {
          const location = resp.headers.get('location');
          if (!location) break;
          const next = new URL(location, currentUrl);
          currentUrl = await assertSafeFacebookUrl(next.toString());
          continue;
        }
        if (resp.ok) {
          const reader = resp.body?.getReader();
          if (reader) {
            const chunks: Uint8Array[] = [];
            let total = 0;
            while (total < 262144) {
              const { done, value } = await reader.read();
              if (done || !value) break;
              chunks.push(value);
              total += value.byteLength;
            }
            html = Buffer.concat(chunks).toString('utf8');
            reader.cancel().catch(() => undefined);
          }
        }
        break;
      }

      const ogImgMatch =
        html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ||
        html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
      const ogTitleMatch =
        html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i) ||
        html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:title["']/i);

      let imageUrl: string | null = null;
      if (ogImgMatch?.[1]) {
        const candidate = decodeHtmlEntities(ogImgMatch[1]);
        try {
          const parsedImg = new URL(candidate);
          if (parsedImg.protocol === 'https:') {
            imageUrl = parsedImg.toString();
          }
        } catch {
          imageUrl = null;
        }
      }

      res.json({
        available: Boolean(imageUrl),
        imageUrl,
        title: ogTitleMatch?.[1] ? decodeHtmlEntities(ogTitleMatch[1]) : null,
        message: imageUrl
          ? 'Preview image retrieved from Facebook.'
          : 'Facebook restricted automated preview access for this link. Please upload the post photo directly.',
      });
    } catch (err) {
      res.status(400).json({
        available: false,
        imageUrl: null,
        message: err instanceof Error ? err.message : 'Unable to retrieve Facebook preview.',
      });
    }
  });

  // Public (rate-limited): optional SMTP forwarding for Prayer Requests
  app.post('/api/contact/prayer', createRateLimiter('prayer', 6, 15 * 60 * 1000), async (req, res) => {
    const body = req.body as { fullName?: unknown; email?: unknown; message?: unknown; website?: unknown };
    // Honeypot field for automated bots
    if (typeof body?.website === 'string' && body.website.trim().length > 0) {
      res.json({ emailSent: false, emailConfigured: false });
      return;
    }
    const message = typeof body?.message === 'string' ? body.message.trim() : '';
    const fullName = typeof body?.fullName === 'string' ? body.fullName.trim().slice(0, 120) : '';
    const email = typeof body?.email === 'string' ? body.email.trim().slice(0, 160) : '';

    if (message.length < 3 || message.length > 3000) {
      res.status(400).json({ error: 'Prayer request message must be between 3 and 3,000 characters.' });
      return;
    }

    const cfg = getEmailConfig();
    if (!cfg.smtpConfigured || !cfg.recipient) {
      res.json({
        emailSent: false,
        emailConfigured: false,
        message: 'Saved privately to the pastoral dashboard. Email forwarding is pending SMTP setup.',
      });
      return;
    }

    try {
      const transporter = nodemailer.createTransport({
        host: cfg.host,
        port: cfg.port,
        secure: cfg.secure,
        auth: { user: cfg.user, pass: cfg.pass },
      });
      await transporter.sendMail({
        from: cfg.from,
        to: cfg.recipient,
        replyTo: email ? email.replace(/[\r\n]+/g, '') : undefined,
        subject: '[SBC CONVERGE] Confidential Prayer Request',
        text: [
          'A confidential prayer request was submitted via the SBC CONVERGE website.',
          '',
          `Name: ${fullName || 'Anonymous'}`,
          `Email: ${email || 'Not provided'}`,
          '',
          'Prayer Request:',
          message,
        ].join('\n'),
      });
      res.json({ emailSent: true, emailConfigured: true });
    } catch {
      res.status(502).json({
        emailSent: false,
        emailConfigured: true,
        error: 'Email delivery failed, though your request was saved privately for the pastoral team.',
      });
    }
  });

  // Public (rate-limited): optional SMTP forwarding for Ministry Interest forms
  app.post('/api/contact/ministry', createRateLimiter('ministry', 6, 15 * 60 * 1000), async (req, res) => {
    const body = req.body as {
      fullName?: unknown;
      email?: unknown;
      contactNumber?: unknown;
      preferredMinistry?: unknown;
      reason?: unknown;
      website?: unknown;
    };
    if (typeof body?.website === 'string' && body.website.trim().length > 0) {
      res.json({ emailSent: false, emailConfigured: false });
      return;
    }
    const fullName = typeof body?.fullName === 'string' ? body.fullName.trim().slice(0, 120) : '';
    const email = typeof body?.email === 'string' ? body.email.trim().slice(0, 160) : '';
    const contactNumber = typeof body?.contactNumber === 'string' ? body.contactNumber.trim().slice(0, 40) : '';
    const preferredMinistry = typeof body?.preferredMinistry === 'string' ? body.preferredMinistry.trim().slice(0, 120) : '';
    const reason = typeof body?.reason === 'string' ? body.reason.trim().slice(0, 2000) : '';

    if (fullName.length < 2 || email.length < 3 || contactNumber.length < 5 || !preferredMinistry || reason.length < 3) {
      res.status(400).json({ error: 'Please complete all required fields.' });
      return;
    }

    const cfg = getEmailConfig();
    if (!cfg.smtpConfigured || !cfg.recipient) {
      res.json({
        emailSent: false,
        emailConfigured: false,
        message: 'Saved securely to the ministry dashboard. Email forwarding is pending SMTP setup.',
      });
      return;
    }

    try {
      const transporter = nodemailer.createTransport({
        host: cfg.host,
        port: cfg.port,
        secure: cfg.secure,
        auth: { user: cfg.user, pass: cfg.pass },
      });
      await transporter.sendMail({
        from: cfg.from,
        to: cfg.recipient,
        replyTo: email.replace(/[\r\n]+/g, ''),
        subject: `[SBC CONVERGE] Ministry Interest: ${preferredMinistry.replace(/[\r\n]+/g, ' ')}`,
        text: [
          'A visitor submitted a ministry interest form on the SBC CONVERGE website.',
          '',
          `Full Name: ${fullName}`,
          `Email: ${email}`,
          `Contact Number: ${contactNumber}`,
          `Preferred Ministry: ${preferredMinistry}`,
          '',
          'Why they are interested in joining:',
          reason,
        ].join('\n'),
      });
      res.json({ emailSent: true, emailConfigured: true });
    } catch {
      res.status(502).json({
        emailSent: false,
        emailConfigured: true,
        error: 'Email delivery failed, though your interest was saved securely.',
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(DIST_DIR));
    app.use((_req, res) => {
      res.sendFile(path.resolve(DIST_DIR, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SBC CONVERGE server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
