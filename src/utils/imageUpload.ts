export interface CompressedImageResult {
  dataUrl: string;
  originalBytes: number;
  compressedBytes: number;
  width: number;
  height: number;
}

export async function compressImageFile(
  file: File,
  maxDimension = 1400,
  quality = 0.82
): Promise<CompressedImageResult> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose a JPEG, PNG, or WebP image file.');
  }
  if (file.size > 15 * 1024 * 1024) {
    throw new Error('Original image must be 15 MB or smaller.');
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not decode the selected image.'));
      el.src = objectUrl;
    });

    let { width, height } = img;
    if (width > maxDimension || height > maxDimension) {
      if (width >= height) {
        height = Math.round((height * maxDimension) / width);
        width = maxDimension;
      } else {
        width = Math.round((width * maxDimension) / height);
        height = maxDimension;
      }
    }

    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, width);
    canvas.height = Math.max(1, height);
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Image compression is not available in this browser.');
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    const outputMime = file.type === 'image/png' ? 'image/webp' : 'image/jpeg';
    let dataUrl = canvas.toDataURL(outputMime, quality);
    if (!dataUrl.startsWith('data:image/webp') && !dataUrl.startsWith('data:image/jpeg')) {
      dataUrl = canvas.toDataURL('image/jpeg', quality);
    }

    const base64Len = dataUrl.length - (dataUrl.indexOf(',') + 1);
    const compressedBytes = Math.round((base64Len * 3) / 4);

    return {
      dataUrl,
      originalBytes: file.size,
      compressedBytes,
      width: canvas.width,
      height: canvas.height,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function uploadImageToServer(
  file: File,
  idToken: string
): Promise<{ url: string; originalBytes: number; uploadedBytes: number }> {
  const compressed = await compressImageFile(file);
  const resp = await fetch('/api/media/upload', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({ dataUrl: compressed.dataUrl }),
  });
  const payload = (await resp.json().catch(() => ({}))) as {
    url?: string;
    bytes?: number;
    error?: string;
  };
  if (!resp.ok || !payload.url) {
    throw new Error(payload.error || 'Image upload failed.');
  }
  return {
    url: payload.url,
    originalBytes: compressed.originalBytes,
    uploadedBytes: payload.bytes ?? compressed.compressedBytes,
  };
}

export async function fetchFacebookPreview(
  url: string,
  idToken: string
): Promise<{ available: boolean; imageUrl: string | null; title: string | null; message: string }> {
  const resp = await fetch('/api/facebook-preview', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({ url }),
  });
  const payload = (await resp.json().catch(() => ({}))) as {
    available?: boolean;
    imageUrl?: string | null;
    title?: string | null;
    message?: string;
    error?: string;
  };
  return {
    available: Boolean(payload.available && payload.imageUrl),
    imageUrl: payload.imageUrl || null,
    title: payload.title || null,
    message:
      payload.message ||
      payload.error ||
      'Facebook restricted preview retrieval. Please upload the image directly.',
  };
}
