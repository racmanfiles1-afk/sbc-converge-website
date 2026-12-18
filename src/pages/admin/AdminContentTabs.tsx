import React, { useRef, useState } from 'react';
import {
  ArrowLeftRight,
  Eye,
  EyeOff,
  Loader2,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useChurchData } from '../../context/ChurchDataContext';
import { auth } from '../../firebase';
import { ANNOUNCEMENT_CATEGORIES, LIMITS } from '../../types';
import type {
  Announcement,
  AnnouncementCategory,
  ChurchEvent,
  DailyVerse,
  Sermon,
  SermonMediaType,
} from '../../types';
import { isSafeImageSrc } from '../../utils/helpers';
import { uploadImageToServer } from '../../utils/imageUpload';
import { ImageUploadField } from '../../components/ImageUploadField';

function InlineDeleteButton({
  confirming,
  onRequest,
  onConfirm,
  onCancel,
  label = 'Delete',
}: {
  confirming: boolean;
  onRequest: () => void;
  onConfirm: () => void;
  onCancel: () => void;
  label?: string;
}) {
  if (confirming) {
    return (
      <div className="inline-flex items-center gap-1.5">
        <button
          type="button"
          onClick={onConfirm}
          className="px-2.5 py-1 text-[11px] font-semibold rounded-md bg-rose-600 text-white hover:bg-rose-700"
        >
          Confirm
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-2 py-1 text-[11px] font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
        >
          Cancel
        </button>
      </div>
    );
  }
  return (
    <button
      type="button"
      onClick={onRequest}
      aria-label={label}
      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40"
    >
      <Trash2 className="w-3.5 h-3.5" />
    </button>
  );
}

// ============================================================================
// DAILY VERSES TAB
// ============================================================================

export function DailyVersesTab() {
  const { dailyVerses, upsertDailyVerse, deleteDailyVerse, showToast } = useChurchData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [text, setText] = useState('');
  const [reference, setReference] = useState('');
  const [translation, setTranslation] = useState('ESV');
  const [theme, setTheme] = useState('');
  const [order, setOrder] = useState(1);

  const openNew = () => {
    setEditingId(null);
    setText('');
    setReference('');
    setTranslation('ESV');
    setTheme('');
    setOrder(dailyVerses.length + 1);
    setShowForm(true);
  };

  const openEdit = (v: DailyVerse) => {
    setEditingId(v.id);
    setText(v.text);
    setReference(v.reference);
    setTranslation(v.translation);
    setTheme(v.theme);
    setOrder(v.order);
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await upsertDailyVerse({ text, reference, translation, theme, order }, editingId || undefined);
      setShowForm(false);
      setEditingId(null);
    } catch {
      showToast('Could not save verse. Ensure text (5+ chars), reference, and translation are valid.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
            Daily Bible Verses ({dailyVerses.length})
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Automatically rotates once per day at 12:00 AM Philippine Time (Asia/Manila).
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E]"
        >
          <Plus className="w-4 h-4" />
          Add Verse
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={(e) => void handleSubmit(e)}
          className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-semibold text-[#0F1F3D] dark:text-white">
              {editingId ? 'Edit Daily Verse' : 'Add Daily Verse'}
            </h3>
            <button type="button" onClick={() => setShowForm(false)} aria-label="Close form">
              <X className="w-4 h-4 text-slate-500" />
            </button>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Scripture Text
            </label>
            <textarea
              required
              minLength={5}
              maxLength={LIMITS.verseText}
              rows={3}
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Reference
              </label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={LIMITS.scriptureRef}
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder="e.g. Matthew 28:19–20"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Translation
              </label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={24}
                value={translation}
                onChange={(e) => setTranslation(e.target.value)}
                placeholder="ESV"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Order
              </label>
              <input
                type="number"
                min={0}
                max={10000}
                value={order}
                onChange={(e) => setOrder(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white tabular-nums"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Theme (optional)
            </label>
            <input
              type="text"
              maxLength={60}
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              placeholder="e.g. Faith, Love, Hope, Great Commission"
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white dark:bg-[#D4A42B] dark:text-[#080F1E] disabled:opacity-60"
            >
              {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {editingId ? 'Save Changes' : 'Add Verse'}
            </button>
          </div>
        </form>
      )}

      <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
        {dailyVerses.map((v) => (
          <div key={v.id} className="p-4 sm:p-5 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#8A6408] dark:text-[#E7C25A]">
                <span className="tabular-nums">#{v.order}</span> · {v.reference} ({v.translation})
                {v.theme ? ` · ${v.theme}` : ''}
              </p>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                “{v.text}”
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => openEdit(v)}
                aria-label="Edit verse"
                className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <InlineDeleteButton
                confirming={confirmDeleteId === v.id}
                onRequest={() => setConfirmDeleteId(v.id)}
                onCancel={() => setConfirmDeleteId(null)}
                onConfirm={() => {
                  setConfirmDeleteId(null);
                  void deleteDailyVerse(v.id, v.isDefault).catch(() =>
                    showToast('Unable to delete verse.', 'error')
                  );
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// ANNOUNCEMENTS TAB
// ============================================================================

const EMPTY_ANNOUNCEMENT: Omit<Announcement, 'id' | 'isDefault'> = {
  title: '',
  category: 'Church News',
  caption: '',
  scriptureRef: '',
  scriptureText: '',
  dateLabel: 'December 2026',
  monthGroup: 'OCTOBER - DECEMBER ANNOUNCEMENTS',
  publishedDate: new Date().toISOString().slice(0, 10),
  facebookUrl: '',
  imageUrl: '',
  published: true,
};

export function AnnouncementsTab() {
  const { announcements, upsertAnnouncement, deleteAnnouncement, showToast } = useChurchData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(EMPTY_ANNOUNCEMENT);

  const openNew = () => {
    setEditingId(null);
    setForm({ ...EMPTY_ANNOUNCEMENT, publishedDate: new Date().toISOString().slice(0, 10) });
    setShowForm(true);
  };

  const openEdit = (a: Announcement) => {
    setEditingId(a.id);
    setForm({
      title: a.title,
      category: a.category,
      caption: a.caption,
      scriptureRef: a.scriptureRef,
      scriptureText: a.scriptureText,
      dateLabel: a.dateLabel,
      monthGroup: a.monthGroup,
      publishedDate: a.publishedDate,
      facebookUrl: a.facebookUrl,
      imageUrl: a.imageUrl,
      published: a.published,
    });
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await upsertAnnouncement(form, editingId || undefined);
      setShowForm(false);
      setEditingId(null);
    } catch {
      showToast('Could not save announcement. Check required fields and HTTPS links.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (a: Announcement) => {
    try {
      await upsertAnnouncement(
        {
          title: a.title,
          category: a.category,
          caption: a.caption,
          scriptureRef: a.scriptureRef,
          scriptureText: a.scriptureText,
          dateLabel: a.dateLabel,
          monthGroup: a.monthGroup,
          publishedDate: a.publishedDate,
          facebookUrl: a.facebookUrl,
          imageUrl: a.imageUrl,
          published: !a.published,
        },
        a.id
      );
    } catch {
      showToast('Could not update publish status.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
            Announcements ({announcements.length})
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Upload official post graphics or attempt Facebook OpenGraph preview retrieval.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white dark:bg-[#D4A42B] dark:text-[#080F1E]"
        >
          <Plus className="w-4 h-4" />
          New Announcement
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={(e) => void handleSubmit(e)}
          className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-semibold text-[#0F1F3D] dark:text-white">
              {editingId ? 'Edit Announcement' : 'Create Announcement'}
            </h3>
            <button type="button" onClick={() => setShowForm(false)} aria-label="Close form">
              <X className="w-4 h-4 text-slate-500" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Title
              </label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={LIMITS.title}
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as AnnouncementCategory })
                }
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              >
                {ANNOUNCEMENT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Display Date
              </label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={LIMITS.shortLabel}
                value={form.dateLabel}
                onChange={(e) => setForm({ ...form, dateLabel: e.target.value })}
                placeholder="e.g. December 2026"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Month Group Heading
              </label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={LIMITS.shortLabel}
                value={form.monthGroup}
                onChange={(e) => setForm({ ...form, monthGroup: e.target.value })}
                placeholder="OCTOBER - DECEMBER ANNOUNCEMENTS"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Sort Date (YYYY-MM-DD)
              </label>
              <input
                type="date"
                required
                value={form.publishedDate}
                onChange={(e) => setForm({ ...form, publishedDate: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white tabular-nums"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Full Caption (emojis and line breaks preserved)
            </label>
            <textarea
              required
              minLength={5}
              maxLength={LIMITS.caption}
              rows={6}
              value={form.caption}
              onChange={(e) => setForm({ ...form, caption: e.target.value })}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Scripture Reference (optional)
              </label>
              <input
                type="text"
                maxLength={LIMITS.scriptureRef}
                value={form.scriptureRef}
                onChange={(e) => setForm({ ...form, scriptureRef: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Scripture Pull Quote (optional)
              </label>
              <input
                type="text"
                maxLength={400}
                value={form.scriptureText}
                onChange={(e) => setForm({ ...form, scriptureText: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Original Facebook Post URL (HTTPS, optional)
            </label>
            <input
              type="url"
              maxLength={LIMITS.url}
              value={form.facebookUrl}
              onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
              placeholder="https://www.facebook.com/..."
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
            />
          </div>

          <ImageUploadField
            label="Announcement Graphic / Photo"
            value={form.imageUrl}
            onChange={(url) => setForm({ ...form, imageUrl: url })}
            facebookUrlToFetch={form.facebookUrl}
            helperText="Leave empty to display the official SBC CONVERGE editorial plate."
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm({ ...form, published: e.target.checked })}
                className="w-4 h-4 accent-[#0F1F3D] dark:accent-[#D4A42B]"
              />
              Published (visible on public website)
            </label>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white dark:bg-[#D4A42B] dark:text-[#080F1E] disabled:opacity-60"
              >
                {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                {editingId ? 'Save Changes' : 'Publish Announcement'}
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
        {announcements.map((a) => (
          <div key={a.id} className="p-4 sm:p-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              {isSafeImageSrc(a.imageUrl) && (
                <img
                  src={a.imageUrl}
                  alt={a.title}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-lg object-cover shrink-0 border border-slate-200 dark:border-slate-700"
                />
              )}
              <div className="min-w-0">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  <span className="text-[#8A6408] dark:text-[#E7C25A] font-medium">{a.category}</span>
                  {' · '}
                  {a.dateLabel}
                  {' · '}
                  <span className={a.published ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}>
                    {a.published ? 'Published' : 'Draft'}
                  </span>
                </p>
                <p className="text-sm font-semibold text-[#0F1F3D] dark:text-white truncate mt-0.5">
                  {a.title}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => void togglePublish(a)}
                title={a.published ? 'Unpublish' : 'Publish'}
                aria-label={a.published ? 'Unpublish announcement' : 'Publish announcement'}
                className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                {a.published ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => openEdit(a)}
                aria-label="Edit announcement"
                className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <InlineDeleteButton
                confirming={confirmDeleteId === a.id}
                onRequest={() => setConfirmDeleteId(a.id)}
                onCancel={() => setConfirmDeleteId(null)}
                onConfirm={() => {
                  setConfirmDeleteId(null);
                  void deleteAnnouncement(a.id, a.isDefault).catch(() =>
                    showToast('Unable to delete announcement.', 'error')
                  );
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// EVENTS TAB
// ============================================================================

const EMPTY_EVENT: Omit<ChurchEvent, 'id' | 'isDefault'> = {
  title: '',
  status: 'upcoming',
  dateLabel: '',
  eventDate: '',
  timeLabel: '',
  location: 'SBC CONVERGE',
  description: '',
  coverImageUrl: '',
  photos: [],
};

export function EventsTab() {
  const { events, upsertEvent, deleteEvent, showToast } = useChurchData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploadingPhotos, setUploadingPhotos] = useState(false);
  const [form, setForm] = useState(EMPTY_EVENT);
  const multiInputRef = useRef<HTMLInputElement | null>(null);

  const openNew = () => {
    setEditingId(null);
    setForm(EMPTY_EVENT);
    setShowForm(true);
  };

  const openEdit = (ev: ChurchEvent) => {
    setEditingId(ev.id);
    setForm({
      title: ev.title,
      status: ev.status,
      dateLabel: ev.dateLabel,
      eventDate: ev.eventDate,
      timeLabel: ev.timeLabel,
      location: ev.location,
      description: ev.description,
      coverImageUrl: ev.coverImageUrl,
      photos: [...(ev.photos || [])],
    });
    setShowForm(true);
  };

  const handleMultiUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (!files.length) return;
    const token = await auth.currentUser?.getIdToken().catch(() => null);
    if (!token) {
      showToast('Please sign in again to upload photos.', 'error');
      return;
    }
    const remaining = LIMITS.maxEventPhotos - form.photos.length;
    const batch = files.slice(0, Math.max(0, remaining));
    if (!batch.length) {
      showToast(`Maximum ${LIMITS.maxEventPhotos} photos per event.`, 'info');
      return;
    }
    setUploadingPhotos(true);
    const uploaded: string[] = [];
    try {
      for (const file of batch) {
        const res = await uploadImageToServer(file, token);
        uploaded.push(res.url);
      }
      setForm((prev) => ({
        ...prev,
        photos: [...prev.photos, ...uploaded].slice(0, LIMITS.maxEventPhotos),
      }));
      showToast(`Uploaded ${uploaded.length} photo(s).`, 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Photo upload failed.', 'error');
    } finally {
      setUploadingPhotos(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await upsertEvent(form, editingId || undefined);
      setShowForm(false);
      setEditingId(null);
    } catch {
      showToast('Could not save event. Check required fields and HTTPS URLs.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const toggleStatus = async (ev: ChurchEvent) => {
    try {
      await upsertEvent(
        {
          title: ev.title,
          status: ev.status === 'upcoming' ? 'past' : 'upcoming',
          dateLabel: ev.dateLabel,
          eventDate: ev.eventDate,
          timeLabel: ev.timeLabel,
          location: ev.location,
          description: ev.description,
          coverImageUrl: ev.coverImageUrl,
          photos: ev.photos || [],
        },
        ev.id
      );
    } catch {
      showToast('Could not move event.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
            Events & Activities ({events.length})
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Create upcoming gatherings, attach up to {LIMITS.maxEventPhotos} photos, or move completed events to Past Activities.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white dark:bg-[#D4A42B] dark:text-[#080F1E]"
        >
          <Plus className="w-4 h-4" />
          New Event
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={(e) => void handleSubmit(e)}
          className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-semibold text-[#0F1F3D] dark:text-white">
              {editingId ? 'Edit Event' : 'Create Event'}
            </h3>
            <button type="button" onClick={() => setShowForm(false)} aria-label="Close form">
              <X className="w-4 h-4 text-slate-500" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Event Title
              </label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={LIMITS.title}
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Status
              </label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value === 'past' ? 'past' : 'upcoming' })
                }
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              >
                <option value="upcoming">Upcoming</option>
                <option value="past">Past Activity</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Date Label
              </label>
              <input
                type="text"
                maxLength={LIMITS.shortLabel}
                value={form.dateLabel}
                onChange={(e) => setForm({ ...form, dateLabel: e.target.value })}
                placeholder="e.g. December 20, 2026"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Sort Date
              </label>
              <input
                type="date"
                value={form.eventDate}
                onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Time Label
              </label>
              <input
                type="text"
                maxLength={LIMITS.shortLabel}
                value={form.timeLabel}
                onChange={(e) => setForm({ ...form, timeLabel: e.target.value })}
                placeholder="Leave blank if TBA"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Location
              </label>
              <input
                type="text"
                maxLength={160}
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Description
            </label>
            <textarea
              required
              minLength={2}
              maxLength={LIMITS.description}
              rows={4}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
            />
          </div>

          <ImageUploadField
            label="Cover Photo"
            value={form.coverImageUrl}
            onChange={(url) => setForm({ ...form, coverImageUrl: url })}
          />

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Additional Event Photos ({form.photos.length} / {LIMITS.maxEventPhotos})
              </label>
              <input
                ref={multiInputRef}
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => void handleMultiUpload(e)}
                className="hidden"
              />
              <button
                type="button"
                disabled={uploadingPhotos || form.photos.length >= LIMITS.maxEventPhotos}
                onClick={() => multiInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-[#0F1F3D] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50"
              >
                {uploadingPhotos ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                Upload Multiple
              </button>
            </div>
            {form.photos.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                {form.photos.map((url, idx) => (
                  <div key={`${url}-${idx}`} className="relative aspect-square rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700">
                    <img src={url} alt={`Event photo ${idx + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          photos: prev.photos.filter((_, i) => i !== idx),
                        }))
                      }
                      aria-label="Remove photo"
                      className="absolute top-1 right-1 w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white dark:bg-[#D4A42B] dark:text-[#080F1E] disabled:opacity-60"
            >
              {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {editingId ? 'Save Changes' : 'Create Event'}
            </button>
          </div>
        </form>
      )}

      <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
        {events.map((ev) => (
          <div key={ev.id} className="p-4 sm:p-5 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                <span className={ev.status === 'upcoming' ? 'text-emerald-700 dark:text-emerald-400 font-medium' : 'text-[#8A6408] dark:text-[#E7C25A] font-medium'}>
                  {ev.status === 'upcoming' ? 'Upcoming' : 'Past Activity'}
                </span>
                {ev.dateLabel ? ` · ${ev.dateLabel}` : ''}
                {ev.timeLabel ? ` · ${ev.timeLabel}` : ''}
                {ev.photos?.length ? ` · ${ev.photos.length} photo${ev.photos.length === 1 ? '' : 's'}` : ''}
              </p>
              <p className="text-sm font-semibold text-[#0F1F3D] dark:text-white truncate mt-0.5">
                {ev.title}
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => void toggleStatus(ev)}
                title={ev.status === 'upcoming' ? 'Move to Past Activities' : 'Move to Upcoming'}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <ArrowLeftRight className="w-3 h-3" />
                {ev.status === 'upcoming' ? 'Mark Past' : 'Mark Upcoming'}
              </button>
              <button
                type="button"
                onClick={() => openEdit(ev)}
                aria-label="Edit event"
                className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <InlineDeleteButton
                confirming={confirmDeleteId === ev.id}
                onRequest={() => setConfirmDeleteId(ev.id)}
                onCancel={() => setConfirmDeleteId(null)}
                onConfirm={() => {
                  setConfirmDeleteId(null);
                  void deleteEvent(ev.id, ev.isDefault).catch(() =>
                    showToast('Unable to delete event.', 'error')
                  );
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// SERMONS TAB
// ============================================================================

const EMPTY_SERMON: Omit<Sermon, 'id' | 'isDefault'> = {
  title: '',
  preacher: 'Pastor Arnel Marianito',
  mediaType: 'Facebook Live Recording',
  dateLabel: '',
  sermonDate: new Date().toISOString().slice(0, 10),
  facebookUrl: '',
  thumbnailUrl: '',
  description: '',
  scriptureRef: '',
};

export function SermonsTab() {
  const { sermons, upsertSermon, deleteSermon, showToast } = useChurchData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(EMPTY_SERMON);

  const openNew = () => {
    setEditingId(null);
    setForm({ ...EMPTY_SERMON, sermonDate: new Date().toISOString().slice(0, 10) });
    setShowForm(true);
  };

  const openEdit = (s: Sermon) => {
    setEditingId(s.id);
    setForm({
      title: s.title,
      preacher: s.preacher,
      mediaType: s.mediaType,
      dateLabel: s.dateLabel,
      sermonDate: s.sermonDate,
      facebookUrl: s.facebookUrl,
      thumbnailUrl: s.thumbnailUrl,
      description: s.description,
      scriptureRef: s.scriptureRef,
    });
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await upsertSermon(form, editingId || undefined);
      setShowForm(false);
      setEditingId(null);
    } catch {
      showToast('Could not save preaching entry. Check required fields and HTTPS URLs.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
            Preaching ({sermons.length})
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Add Facebook Live recordings or preaching photographs.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white dark:bg-[#D4A42B] dark:text-[#080F1E]"
        >
          <Plus className="w-4 h-4" />
          Add Preaching
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={(e) => void handleSubmit(e)}
          className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-semibold text-[#0F1F3D] dark:text-white">
              {editingId ? 'Edit Preaching' : 'Add Preaching'}
            </h3>
            <button type="button" onClick={() => setShowForm(false)} aria-label="Close form">
              <X className="w-4 h-4 text-slate-500" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Preaching Title
              </label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={LIMITS.title}
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Media Type
              </label>
              <select
                value={form.mediaType}
                onChange={(e) => setForm({ ...form, mediaType: e.target.value as SermonMediaType })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              >
                <option value="Facebook Live Recording">Facebook Live Recording</option>
                <option value="Preaching Photograph">Preaching Photograph</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Preacher
              </label>
              <input
                type="text"
                maxLength={LIMITS.fullName}
                value={form.preacher}
                onChange={(e) => setForm({ ...form, preacher: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Display Date
              </label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={LIMITS.shortLabel}
                value={form.dateLabel}
                onChange={(e) => setForm({ ...form, dateLabel: e.target.value })}
                placeholder="e.g. December 13, 2026"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Sort Date
              </label>
              <input
                type="date"
                required
                value={form.sermonDate}
                onChange={(e) => setForm({ ...form, sermonDate: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Scripture Ref
              </label>
              <input
                type="text"
                maxLength={LIMITS.scriptureRef}
                value={form.scriptureRef}
                onChange={(e) => setForm({ ...form, scriptureRef: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Facebook Link (HTTPS)
            </label>
            <input
              type="url"
              maxLength={LIMITS.url}
              value={form.facebookUrl}
              onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
              placeholder="https://www.facebook.com/..."
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
            />
          </div>

          <ImageUploadField
            label="Thumbnail / Preaching Photo"
            value={form.thumbnailUrl}
            onChange={(url) => setForm({ ...form, thumbnailUrl: url })}
            facebookUrlToFetch={form.facebookUrl}
          />

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Short Summary (optional)
            </label>
            <textarea
              rows={3}
              maxLength={1000}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white dark:bg-[#D4A42B] dark:text-[#080F1E] disabled:opacity-60"
            >
              {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {editingId ? 'Save Changes' : 'Add Preaching'}
            </button>
          </div>
        </form>
      )}

      <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
        {sermons.map((s) => (
          <div key={s.id} className="p-4 sm:p-5 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                <span className="text-[#8A6408] dark:text-[#E7C25A] font-medium">{s.mediaType}</span>
                {' · '}
                {s.dateLabel}
                {s.preacher ? ` · ${s.preacher}` : ''}
              </p>
              <p className="text-sm font-semibold text-[#0F1F3D] dark:text-white truncate mt-0.5">
                {s.title}
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => openEdit(s)}
                aria-label="Edit preaching"
                className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <InlineDeleteButton
                confirming={confirmDeleteId === s.id}
                onRequest={() => setConfirmDeleteId(s.id)}
                onCancel={() => setConfirmDeleteId(null)}
                onConfirm={() => {
                  setConfirmDeleteId(null);
                  void deleteSermon(s.id, s.isDefault).catch(() =>
                    showToast('Unable to delete preaching entry.', 'error')
                  );
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
