import React, { useRef, useState } from 'react';
import { Globe, Loader2, Trash2, Upload } from 'lucide-react';
import { auth } from '../firebase';
import { fetchFacebookPreview, uploadImageToServer } from '../utils/imageUpload';
import { formatBytes, isSafeImageSrc } from '../utils/helpers';
import { useChurchData } from '../context/ChurchDataContext';

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  facebookUrlToFetch?: string;
  helperText?: string;
}

export function ImageUploadField({
  label,
  value,
  onChange,
  facebookUrlToFetch,
  helperText,
}: ImageUploadFieldProps) {
  const { showToast } = useChurchData();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [fetchingFb, setFetchingFb] = useState(false);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const token = await auth.currentUser?.getIdToken().catch(() => null);
    if (!token) {
      showToast('Please sign in again to upload images.', 'error');
      return;
    }
    setUploading(true);
    setStatusNote(null);
    try {
      const res = await uploadImageToServer(file, token);
      onChange(res.url);
      setStatusNote(
        `Optimized from ${formatBytes(res.originalBytes)} to ${formatBytes(res.uploadedBytes)}.`
      );
      showToast('Image compressed and uploaded.', 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Upload failed.';
      setStatusNote(msg);
      showToast(msg, 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleFetchFacebook = async () => {
    if (!facebookUrlToFetch?.trim()) {
      showToast('Enter a Facebook post link first.', 'info');
      return;
    }
    const token = await auth.currentUser?.getIdToken().catch(() => null);
    if (!token) {
      showToast('Please sign in again.', 'error');
      return;
    }
    setFetchingFb(true);
    setStatusNote(null);
    try {
      const res = await fetchFacebookPreview(facebookUrlToFetch.trim(), token);
      setStatusNote(res.message);
      if (res.available && res.imageUrl) {
        onChange(res.imageUrl);
        showToast('Preview image retrieved from Facebook.', 'success');
      } else {
        showToast(res.message, 'info');
      }
    } catch {
      setStatusNote('Facebook restricted preview access. Upload the photo directly.');
    } finally {
      setFetchingFb(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">{label}</label>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://... or upload an image"
          className="flex-1 min-w-0 px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
        />
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => void handleFile(e)}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-[#0F1F3D] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 disabled:opacity-60"
        >
          {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
          {uploading ? 'Uploading…' : 'Upload Photo'}
        </button>
        {facebookUrlToFetch !== undefined && (
          <button
            type="button"
            onClick={() => void handleFetchFacebook()}
            disabled={fetchingFb}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 disabled:opacity-60"
          >
            {fetchingFb ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Globe className="w-3.5 h-3.5" />}
            Fetch FB Image
          </button>
        )}
      </div>

      {isSafeImageSrc(value) && (
        <div className="relative inline-block mt-1">
          <img
            src={value}
            alt="Preview"
            referrerPolicy="no-referrer"
            className="h-24 w-auto max-w-full rounded-lg border border-slate-200 dark:border-slate-700 object-cover"
          />
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Clear image"
            className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-rose-600 text-white flex items-center justify-center shadow hover:bg-rose-700"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      )}

      {(statusNote || helperText) && (
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          {statusNote || helperText}
        </p>
      )}
    </div>
  );
}
