import React, { useCallback, useEffect, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { Loader2, Mail, Save, ShieldCheck, Trash2, UserPlus } from 'lucide-react';
import { auth, db, handleFirestoreError, OperationType } from '../../firebase';
import { useChurchData } from '../../context/ChurchDataContext';
import { BOOTSTRAP_ADMIN_EMAIL } from '../../data/seedData';
import { LIMITS } from '../../types';
import type { AdminRole, AdminUserRecord, SiteSettings } from '../../types';
import { formatTimestamp } from '../../utils/helpers';

interface EmailStatusResponse {
  smtpConfigured: boolean;
  recipientConfigured: boolean;
  recipientMasked: string | null;
  requiredVars: string[];
}

export function AdminSettingsTab() {
  const { settings, saveSiteSettings, isSuperAdmin, user, showToast } = useChurchData();
  const [form, setForm] = useState<SiteSettings>(settings);
  const [saving, setSaving] = useState(false);

  const [emailStatus, setEmailStatus] = useState<EmailStatusResponse | null>(null);
  const [loadingEmailStatus, setLoadingEmailStatus] = useState(true);

  // Admin Team RBAC state (super_admin only)
  const [admins, setAdmins] = useState<AdminUserRecord[]>([]);
  const [loadingAdmins, setLoadingAdmins] = useState(false);
  const [newUid, setNewUid] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newDisplayName, setNewDisplayName] = useState('');
  const [newRole, setNewRole] = useState<AdminRole>('editor');
  const [savingAdmin, setSavingAdmin] = useState(false);
  const [confirmRemoveUid, setConfirmRemoveUid] = useState<string | null>(null);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoadingEmailStatus(true);
      try {
        const token = await auth.currentUser?.getIdToken();
        if (!token) return;
        const resp = await fetch('/api/config/email-status', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!resp.ok) return;
        const data = (await resp.json()) as EmailStatusResponse;
        if (!cancelled) setEmailStatus(data);
      } catch {
        // ignore network errors
      } finally {
        if (!cancelled) setLoadingEmailStatus(false);
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const loadAdmins = useCallback(async () => {
    if (!isSuperAdmin) return;
    setLoadingAdmins(true);
    try {
      const snap = await getDocs(query(collection(db, 'admins'), limit(100)));
      const rows: AdminUserRecord[] = snap.docs.map((d) => {
        const data = d.data();
        const role: AdminRole =
          data.role === 'super_admin' || data.role === 'pastor' || data.role === 'editor'
            ? data.role
            : 'editor';
        return {
          id: d.id,
          email: String(data.email || ''),
          displayName: String(data.displayName || ''),
          role,
          createdAt: formatTimestamp(data.createdAt),
        };
      });
      setAdmins(rows);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.LIST, 'admins');
      } catch {
        showToast('Could not load admin team records.', 'error');
      }
    } finally {
      setLoadingAdmins(false);
    }
  }, [isSuperAdmin, showToast]);

  useEffect(() => {
    void loadAdmins();
  }, [loadAdmins]);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveSiteSettings(form);
    } catch {
      showToast('Could not save settings. Check that links use HTTPS.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleAddOrUpdateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSuperAdmin) return;
    const uid = newUid.trim();
    const email = newEmail.trim();
    const displayName = newDisplayName.trim();
    if (!/^[a-zA-Z0-9_-]{4,128}$/.test(uid)) {
      showToast('Enter a valid Firebase User UID (copied from the user’s sign-in screen).', 'error');
      return;
    }
    if (email.length < 3 || displayName.length < 1) {
      showToast('Enter the team member’s email and display name.', 'error');
      return;
    }
    setSavingAdmin(true);
    try {
      const ref = doc(db, 'admins', uid);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        await updateDoc(ref, {
          email: email.slice(0, LIMITS.email),
          displayName: displayName.slice(0, LIMITS.fullName),
          role: newRole,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(ref, {
          email: email.slice(0, LIMITS.email),
          displayName: displayName.slice(0, LIMITS.fullName),
          role: newRole,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      setNewUid('');
      setNewEmail('');
      setNewDisplayName('');
      setNewRole('editor');
      await loadAdmins();
      showToast('Administrator permissions saved.', 'success');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, `admins/${uid}`);
      } catch {
        showToast('Could not update administrator record.', 'error');
      }
    } finally {
      setSavingAdmin(false);
    }
  };

  const handleChangeRole = async (record: AdminUserRecord, role: AdminRole) => {
    if (!isSuperAdmin) return;
    try {
      await updateDoc(doc(db, 'admins', record.id), {
        email: record.email,
        displayName: record.displayName,
        role,
        updatedAt: serverTimestamp(),
      });
      setAdmins((prev) => prev.map((a) => (a.id === record.id ? { ...a, role } : a)));
      showToast(`Updated ${record.displayName} to ${role.replace('_', ' ')}.`, 'success');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, `admins/${record.id}`);
      } catch {
        showToast('Could not update role.', 'error');
      }
    }
  };

  const handleRemoveAdmin = async (uid: string) => {
    if (!isSuperAdmin) return;
    try {
      await deleteDoc(doc(db, 'admins', uid));
      setAdmins((prev) => prev.filter((a) => a.id !== uid));
      showToast('Administrator access revoked.', 'success');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, `admins/${uid}`);
      } catch {
        showToast('Could not remove administrator.', 'error');
      }
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <form onSubmit={(e) => void handleSaveSettings(e)} className="space-y-6">
        {/* Theme & Background Music */}
        <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          <h2 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
            Appearance & Background Music
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Default Theme for New Visitors
              </label>
              <select
                value={form.defaultTheme}
                onChange={(e) =>
                  setForm({ ...form, defaultTheme: e.target.value === 'dark' ? 'dark' : 'light' })
                }
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              >
                <option value="light">Light Mode</option>
                <option value="dark">Dark Mode</option>
              </select>
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200 sm:mt-5 cursor-pointer">
              <input
                type="checkbox"
                checked={form.musicEnabled}
                onChange={(e) => setForm({ ...form, musicEnabled: e.target.checked })}
                className="w-4 h-4 accent-[#0F1F3D] dark:accent-[#D4A42B]"
              />
              Show optional background worship music player
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Track Title
              </label>
              <input
                type="text"
                maxLength={120}
                value={form.musicTitle}
                onChange={(e) => setForm({ ...form, musicTitle: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                YouTube URL (HTTPS)
              </label>
              <input
                type="url"
                maxLength={300}
                value={form.musicYoutubeUrl}
                onChange={(e) => setForm({ ...form, musicYoutubeUrl: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Contact & Social Links */}
        <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          <h2 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
            Location, Contact & Social Links
          </h2>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Church Address
            </label>
            <input
              type="text"
              maxLength={240}
              value={form.locationText}
              onChange={(e) => setForm({ ...form, locationText: e.target.value })}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Public Contact Email (optional)
              </label>
              <input
                type="email"
                maxLength={LIMITS.email}
                value={form.contactEmail}
                onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Public Contact Phone (optional)
              </label>
              <input
                type="text"
                maxLength={60}
                value={form.contactPhone}
                onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                The Convergence Facebook URL
              </label>
              <input
                type="url"
                maxLength={LIMITS.url}
                value={form.theConvergenceUrl}
                onChange={(e) => setForm({ ...form, theConvergenceUrl: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Ignite Worship Facebook URL
              </label>
              <input
                type="url"
                maxLength={LIMITS.url}
                value={form.igniteWorshipUrl}
                onChange={(e) => setForm({ ...form, igniteWorshipUrl: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                KTopia Facebook URL
              </label>
              <input
                type="url"
                maxLength={LIMITS.url}
                value={form.ktopiaUrl}
                onChange={(e) => setForm({ ...form, ktopiaUrl: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Primary Facebook URL
              </label>
              <input
                type="url"
                maxLength={LIMITS.url}
                value={form.facebookUrl}
                onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {saving ? 'Saving…' : 'Save Settings'}
          </button>
        </div>
      </form>

      {/* Email Notification Configuration */}
      <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-[#8A6408] dark:text-[#E7C25A]" />
          <h2 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
            Email Forwarding Configuration
          </h2>
        </div>

        {loadingEmailStatus ? (
          <p className="text-xs text-slate-500">Checking server email configuration…</p>
        ) : emailStatus && emailStatus.smtpConfigured && emailStatus.recipientConfigured ? (
          <div className="text-sm text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-lg p-4">
            Automatic email forwarding is active. Prayer requests and ministry interest submissions are forwarded to{' '}
            <span className="font-semibold">{emailStatus.recipientMasked}</span>.
          </div>
        ) : (
          <div className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            <p>
              Automatic email forwarding is currently{' '}
              <span className="font-semibold text-amber-700 dark:text-amber-400">
                pending setup
              </span>
              . All prayer requests and ministry interest forms are still safely saved in Firebase Firestore for review in this dashboard.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              To enable email delivery, add these server secrets in your hosting or AI Studio Secrets panel (never in client code):
            </p>
            <ul className="list-disc pl-5 text-xs font-mono text-slate-700 dark:text-slate-200 space-y-0.5">
              {(
                emailStatus?.requiredVars || [
                  'SMTP_HOST',
                  'SMTP_PORT',
                  'SMTP_USER',
                  'SMTP_PASS',
                  'CHURCH_NOTIFICATION_EMAIL',
                ]
              ).map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Super Admin: Team RBAC */}
      {isSuperAdmin && (
        <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#8A6408] dark:text-[#E7C25A]" />
            <h2 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
              Admin Team & Roles
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Initial Super Admin account: <span className="font-medium text-slate-700 dark:text-slate-200">{BOOTSTRAP_ADMIN_EMAIL}</span>. Ask another team member to visit <span className="font-mono">/admin</span>, sign in with Google, and send you their User UID shown on screen.{' '}
            <span className="font-medium">Editor</span> manages public content;{' '}
            <span className="font-medium">Pastor</span> also reads confidential prayer requests;{' '}
            <span className="font-medium">Super Admin</span> also manages this team list.
          </p>

          <form onSubmit={(e) => void handleAddOrUpdateAdmin(e)} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
            <div className="sm:col-span-4">
              <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                Firebase User UID
              </label>
              <input
                type="text"
                required
                value={newUid}
                onChange={(e) => setNewUid(e.target.value)}
                placeholder="Paste UID…"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white font-mono"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                Email
              </label>
              <input
                type="email"
                required
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                Display Name
              </label>
              <input
                type="text"
                required
                value={newDisplayName}
                onChange={(e) => setNewDisplayName(e.target.value)}
                placeholder="Name"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                Role
              </label>
              <select
                value={newRole}
                onChange={(e) => setNewRole(e.target.value as AdminRole)}
                className="w-full px-2.5 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              >
                <option value="editor">Editor</option>
                <option value="pastor">Pastor</option>
                <option value="super_admin">Super Admin</option>
              </select>
            </div>
            <div className="sm:col-span-1">
              <button
                type="submit"
                disabled={savingAdmin}
                aria-label="Add or update admin"
                className="w-full inline-flex items-center justify-center px-3 py-2 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white dark:bg-[#D4A42B] dark:text-[#080F1E] disabled:opacity-50"
              >
                {savingAdmin ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <UserPlus className="w-3.5 h-3.5" />}
              </button>
            </div>
          </form>

          {loadingAdmins ? (
            <div className="py-6 flex justify-center text-slate-400">
              <Loader2 className="w-5 h-5 animate-spin" />
            </div>
          ) : admins.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400 pt-2">
              No additional team members have been added yet.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800 border-t border-slate-100 dark:border-slate-800">
              {admins.map((rec) => {
                const isSelf = user?.uid === rec.id;
                return (
                  <div key={rec.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0F1F3D] dark:text-white">
                        {rec.displayName}
                        {isSelf && (
                          <span className="ml-2 text-xs font-normal text-slate-400">(You)</span>
                        )}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {rec.email} · <span className="font-mono">{rec.id}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        aria-label={`Role for ${rec.displayName}`}
                        value={rec.role}
                        onChange={(e) => void handleChangeRole(rec, e.target.value as AdminRole)}
                        className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
                      >
                        <option value="editor">Editor</option>
                        <option value="pastor">Pastor</option>
                        <option value="super_admin">Super Admin</option>
                      </select>
                      {!isSelf &&
                        (confirmRemoveUid === rec.id ? (
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                setConfirmRemoveUid(null);
                                void handleRemoveAdmin(rec.id);
                              }}
                              className="px-2 py-1 text-[11px] font-semibold rounded bg-rose-600 text-white"
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmRemoveUid(null)}
                              className="px-2 py-1 text-[11px] rounded border border-slate-200 dark:border-slate-700"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmRemoveUid(rec.id)}
                            aria-label={`Remove ${rec.displayName}`}
                            className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
