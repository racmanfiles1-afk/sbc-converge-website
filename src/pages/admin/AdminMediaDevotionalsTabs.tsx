import React, { useRef, useState } from 'react';
import { Eye, EyeOff, Loader2, Pencil, Plus, Trash2, Upload, X } from 'lucide-react';
import { useChurchData } from '../../context/ChurchDataContext';
import { auth } from '../../firebase';
import { LIMITS } from '../../types';
import type { Devotional, GalleryPhoto, Ministry, MinistryGroupType } from '../../types';
import { isSafeImageSrc } from '../../utils/helpers';
import { uploadImageToServer } from '../../utils/imageUpload';
import { ImageUploadField } from '../../components/ImageUploadField';
import { MinistryInterestsPanel } from './AdminSubmissionsTabs';

function ConfirmTrash({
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
          className="px-2 py-1 text-[11px] rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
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
      className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40"
    >
      <Trash2 className="w-3.5 h-3.5" />
    </button>
  );
}

// ============================================================================
// GALLERY TAB
// ============================================================================

export function GalleryTab() {
  const {
    gallery,
    galleryCategories,
    upsertGalleryPhoto,
    deleteGalleryPhoto,
    addGalleryCategory,
    deleteGalleryCategory,
    showToast,
  } = useChurchData();

  const defaultCat = galleryCategories[0]?.name || 'Sunday Worship';
  const [bulkCategory, setBulkCategory] = useState(defaultCat);
  const [bulkDateLabel, setBulkDateLabel] = useState('');
  const [bulkUploading, setBulkUploading] = useState(false);
  const bulkRef = useRef<HTMLInputElement | null>(null);

  const [newCategory, setNewCategory] = useState('');
  const [addingCat, setAddingCat] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmDeleteCatId, setConfirmDeleteCatId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState<Omit<GalleryPhoto, 'id' | 'isDefault'>>({
    title: '',
    caption: '',
    category: defaultCat,
    dateLabel: '',
    imageUrl: '',
  });

  const handleBulkUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (!files.length) return;
    const token = await auth.currentUser?.getIdToken().catch(() => null);
    if (!token) {
      showToast('Please sign in again to upload photos.', 'error');
      return;
    }
    setBulkUploading(true);
    let successCount = 0;
    try {
      for (const file of files) {
        const res = await uploadImageToServer(file, token);
        const cleanTitle =
          file.name
            .replace(/\.[^.]+$/, '')
            .replace(/[-_]+/g, ' ')
            .trim()
            .slice(0, 140) || 'Church Photo';
        await upsertGalleryPhoto({
          title: cleanTitle,
          caption: '',
          category: bulkCategory || defaultCat,
          dateLabel: bulkDateLabel.trim(),
          imageUrl: res.url,
        });
        successCount += 1;
      }
      showToast(`Added ${successCount} photo(s) to the gallery.`, 'success');
    } catch (err) {
      showToast(
        err instanceof Error && !err.message.startsWith('{')
          ? err.message
          : 'Some photos could not be uploaded.',
        'error'
      );
    } finally {
      setBulkUploading(false);
    }
  };

  const openEdit = (p: GalleryPhoto) => {
    setEditingId(p.id);
    setForm({
      title: p.title,
      caption: p.caption,
      category: p.category,
      dateLabel: p.dateLabel,
      imageUrl: p.imageUrl,
    });
    setShowForm(true);
  };

  const openNew = () => {
    setEditingId(null);
    setForm({
      title: '',
      caption: '',
      category: galleryCategories[0]?.name || 'Sunday Worship',
      dateLabel: '',
      imageUrl: '',
    });
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await upsertGalleryPhoto(form, editingId || undefined);
      setShowForm(false);
      setEditingId(null);
    } catch (err) {
      showToast(
        err instanceof Error && !err.message.startsWith('{')
          ? err.message
          : 'Could not save photo. Upload an image or provide a valid HTTPS URL.',
        'error'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategory.trim()) return;
    setAddingCat(true);
    try {
      await addGalleryCategory(newCategory);
      setNewCategory('');
    } catch {
      showToast('Could not add category.', 'error');
    } finally {
      setAddingCat(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
            Photo Gallery ({gallery.length})
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Upload one or multiple photos at once. Images are automatically compressed before upload.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white dark:bg-[#D4A42B] dark:text-[#080F1E]"
        >
          <Plus className="w-4 h-4" />
          Add Single Photo
        </button>
      </div>

      {/* Quick Multi-File Upload */}
      <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
        <p className="text-xs font-semibold text-[#0F1F3D] dark:text-white">Quick Batch Upload</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <div>
            <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
              Target Category
            </label>
            <select
              value={bulkCategory}
              onChange={(e) => setBulkCategory(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
            >
              {galleryCategories.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
              Date Label (optional)
            </label>
            <input
              type="text"
              maxLength={LIMITS.shortLabel}
              value={bulkDateLabel}
              onChange={(e) => setBulkDateLabel(e.target.value)}
              placeholder="e.g. December 2026"
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
            />
          </div>
          <div>
            <input
              ref={bulkRef}
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => void handleBulkUpload(e)}
              className="hidden"
            />
            <button
              type="button"
              disabled={bulkUploading}
              onClick={() => bulkRef.current?.click()}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-[#0F1F3D] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-60"
            >
              {bulkUploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
              {bulkUploading ? 'Uploading Photos…' : 'Select Multiple Photos'}
            </button>
          </div>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          Note: Files uploaded to the server are stored on the running container and can reset after a fresh cold deployment. For permanent hosting, you may also paste an HTTPS image URL.
        </p>
      </div>

      {/* Single Photo Form */}
      {showForm && (
        <form
          onSubmit={(e) => void handleSave(e)}
          className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-semibold text-[#0F1F3D] dark:text-white">
              {editingId ? 'Edit Photo Details' : 'Add Gallery Photo'}
            </h3>
            <button type="button" onClick={() => setShowForm(false)} aria-label="Close form">
              <X className="w-4 h-4 text-slate-500" />
            </button>
          </div>

          <ImageUploadField
            label="Photograph"
            value={form.imageUrl}
            onChange={(url) => setForm({ ...form, imageUrl: url })}
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Title
              </label>
              <input
                type="text"
                required
                minLength={1}
                maxLength={140}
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
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              >
                {galleryCategories.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Date Label (optional)
              </label>
              <input
                type="text"
                maxLength={LIMITS.shortLabel}
                value={form.dateLabel}
                onChange={(e) => setForm({ ...form, dateLabel: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Caption (optional)
            </label>
            <textarea
              rows={2}
              maxLength={500}
              value={form.caption}
              onChange={(e) => setForm({ ...form, caption: e.target.value })}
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
              {editingId ? 'Save Changes' : 'Add Photo'}
            </button>
          </div>
        </form>
      )}

      {/* Photo grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {gallery.map((p) => (
          <div
            key={p.id}
            className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden flex flex-col"
          >
            {isSafeImageSrc(p.imageUrl) && (
              <img
                src={p.imageUrl}
                alt={p.title}
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
              />
            )}
            <div className="p-4 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#8A6408] dark:text-[#E7C25A]">
                  {p.category}
                  {p.dateLabel ? ` · ${p.dateLabel}` : ''}
                </p>
                <p className="text-sm font-semibold text-[#0F1F3D] dark:text-white truncate mt-0.5">
                  {p.title}
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => openEdit(p)}
                  aria-label="Edit photo"
                  className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <ConfirmTrash
                  confirming={confirmDeleteId === p.id}
                  onRequest={() => setConfirmDeleteId(p.id)}
                  onCancel={() => setConfirmDeleteId(null)}
                  onConfirm={() => {
                    setConfirmDeleteId(null);
                    void deleteGalleryPhoto(p.id, p.isDefault).catch(() =>
                      showToast('Unable to remove photo.', 'error')
                    );
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Categories manager */}
      <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <h3 className="font-serif text-xl font-semibold text-[#0F1F3D] dark:text-white">
          Gallery Categories
        </h3>
        <form onSubmit={(e) => void handleAddCategory(e)} className="flex gap-2 max-w-md">
          <input
            type="text"
            maxLength={80}
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            placeholder="New album category name…"
            className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
          />
          <button
            type="submit"
            disabled={addingCat || !newCategory.trim()}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white dark:bg-[#D4A42B] dark:text-[#080F1E] disabled:opacity-50"
          >
            Add
          </button>
        </form>
        <div className="divide-y divide-slate-100 dark:divide-slate-800 border-t border-slate-100 dark:border-slate-800">
          {galleryCategories.map((c) => (
            <div key={c.id} className="py-2.5 flex items-center justify-between gap-3 text-sm">
              <span className="text-[#0F1F3D] dark:text-slate-100">{c.name}</span>
              {!c.isDefault && (
                <ConfirmTrash
                  confirming={confirmDeleteCatId === c.id}
                  onRequest={() => setConfirmDeleteCatId(c.id)}
                  onCancel={() => setConfirmDeleteCatId(null)}
                  onConfirm={() => {
                    setConfirmDeleteCatId(null);
                    void deleteGalleryCategory(c.id).catch(() =>
                      showToast('Unable to remove category.', 'error')
                    );
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MINISTRIES TAB (with Volunteer Interests sub-tab)
// ============================================================================

const EMPTY_MINISTRY: Omit<Ministry, 'id' | 'isDefault'> = {
  name: '',
  subtitle: '',
  groupType: 'Converge Group',
  description: '',
  activities: [],
  schedule: '',
  facebookUrl: '',
  imageUrl: '',
  order: 10,
};

export function MinistriesTab() {
  const { ministries, upsertMinistry, deleteMinistry, showToast } = useChurchData();
  const [subTab, setSubTab] = useState<'list' | 'interests'>('list');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [activitiesText, setActivitiesText] = useState('');
  const [form, setForm] = useState(EMPTY_MINISTRY);

  const openNew = () => {
    setEditingId(null);
    setForm({ ...EMPTY_MINISTRY, order: ministries.length + 1 });
    setActivitiesText('');
    setShowForm(true);
  };

  const openEdit = (m: Ministry) => {
    setEditingId(m.id);
    setForm({
      name: m.name,
      subtitle: m.subtitle,
      groupType: m.groupType,
      description: m.description,
      activities: [...(m.activities || [])],
      schedule: m.schedule,
      facebookUrl: m.facebookUrl || '',
      imageUrl: m.imageUrl,
      order: m.order,
    });
    setActivitiesText((m.activities || []).join('\n'));
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const activities = activitiesText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .slice(0, LIMITS.maxActivities);
      await upsertMinistry({ ...form, activities }, editingId || undefined);
      setShowForm(false);
      setEditingId(null);
    } catch {
      showToast('Could not save ministry. Check required fields and URLs.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
            Ministries & Volunteer Interests
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Manage Campus Fellowships, Converge Groups, add new ministries, and review interest submissions.
          </p>
        </div>
        {subTab === 'list' && (
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white dark:bg-[#D4A42B] dark:text-[#080F1E]"
          >
            <Plus className="w-4 h-4" />
            Add Ministry
          </button>
        )}
      </div>

      <div className="flex items-center gap-1.5 p-1 bg-slate-200/70 dark:bg-[#0F1B33] rounded-lg w-fit">
        <button
          type="button"
          onClick={() => setSubTab('list')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors ${
            subTab === 'list'
              ? 'bg-white dark:bg-[#1A2F57] text-[#0F1F3D] dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          Ministries ({ministries.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('interests')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors ${
            subTab === 'interests'
              ? 'bg-white dark:bg-[#1A2F57] text-[#0F1F3D] dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          Interest Submissions
        </button>
      </div>

      {subTab === 'interests' ? (
        <MinistryInterestsPanel />
      ) : (
        <>
          {showForm && (
            <form
              onSubmit={(e) => void handleSubmit(e)}
              className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl font-semibold text-[#0F1F3D] dark:text-white">
                  {editingId ? 'Edit Ministry' : 'Add Ministry'}
                </h3>
                <button type="button" onClick={() => setShowForm(false)} aria-label="Close form">
                  <X className="w-4 h-4 text-slate-500" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={120}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Group Type
                  </label>
                  <select
                    value={form.groupType}
                    onChange={(e) =>
                      setForm({ ...form, groupType: e.target.value as MinistryGroupType })
                    }
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
                  >
                    <option value="Campus Fellowship">Campus Fellowship</option>
                    <option value="Converge Group">Converge Group</option>
                    <option value="SocMed Ministry">SocMed Ministry</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={1000}
                    value={form.order}
                    onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Subtitle / Full Meaning
                  </label>
                  <input
                    type="text"
                    maxLength={160}
                    value={form.subtitle}
                    onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Schedule (leave blank if TBA)
                  </label>
                  <input
                    type="text"
                    maxLength={120}
                    value={form.schedule}
                    onChange={(e) => setForm({ ...form, schedule: e.target.value })}
                    placeholder="e.g. Every Friday · 5:00 PM"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Facebook Page URL (leave blank if TBA)
                </label>
                <input
                  type="url"
                  maxLength={LIMITS.url}
                  value={form.facebookUrl || ''}
                  onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
                  placeholder="https://www.facebook.com/..."
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Description
                </label>
                <textarea
                  required
                  minLength={5}
                  maxLength={LIMITS.description}
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Key Activities (one per line, max {LIMITS.maxActivities})
                </label>
                <textarea
                  rows={3}
                  value={activitiesText}
                  onChange={(e) => setActivitiesText(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
                />
              </div>

              <ImageUploadField
                label="Ministry Photo (optional)"
                value={form.imageUrl}
                onChange={(url) => setForm({ ...form, imageUrl: url })}
              />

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
                  {editingId ? 'Save Changes' : 'Add Ministry'}
                </button>
              </div>
            </form>
          )}

          <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
            {ministries.map((m) => (
              <div key={m.id} className="p-4 sm:p-5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    <span className="text-[#8A6408] dark:text-[#E7C25A] font-medium">
                      {m.groupType}
                    </span>
                    {m.schedule ? ` · ${m.schedule}` : ''}
                  </p>
                  <p className="text-sm font-semibold text-[#0F1F3D] dark:text-white truncate mt-0.5">
                    {m.name}
                    {m.subtitle ? ` — ${m.subtitle}` : ''}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEdit(m)}
                    aria-label="Edit ministry"
                    className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <ConfirmTrash
                    confirming={confirmDeleteId === m.id}
                    onRequest={() => setConfirmDeleteId(m.id)}
                    onCancel={() => setConfirmDeleteId(null)}
                    onConfirm={() => {
                      setConfirmDeleteId(null);
                      void deleteMinistry(m.id, m.isDefault).catch(() =>
                        showToast('Unable to delete ministry.', 'error')
                      );
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ============================================================================
// DEVOTIONALS TAB
// ============================================================================

const EMPTY_DEVOTIONAL: Omit<Devotional, 'id' | 'isDefault'> = {
  title: '',
  dateLabel: '',
  publishedDate: new Date().toISOString().slice(0, 10),
  bibleVerse: '',
  bibleReference: '',
  translation: 'ESV',
  reflection: '',
  application: '',
  prayer: '',
  author: 'SBC CONVERGE Pastoral Team',
  status: 'published',
};

export function DevotionalsTab() {
  const { devotionals, upsertDevotional, deleteDevotional, showToast } = useChurchData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(EMPTY_DEVOTIONAL);

  const openNew = () => {
    setEditingId(null);
    setForm({ ...EMPTY_DEVOTIONAL, publishedDate: new Date().toISOString().slice(0, 10) });
    setShowForm(true);
  };

  const openEdit = (d: Devotional) => {
    setEditingId(d.id);
    setForm({
      title: d.title,
      dateLabel: d.dateLabel,
      publishedDate: d.publishedDate,
      bibleVerse: d.bibleVerse,
      bibleReference: d.bibleReference,
      translation: d.translation,
      reflection: d.reflection,
      application: d.application,
      prayer: d.prayer,
      author: d.author,
      status: d.status,
    });
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await upsertDevotional(form, editingId || undefined);
      setShowForm(false);
      setEditingId(null);
    } catch {
      showToast('Could not save devotional. Ensure reflection (10+ chars), verse, application, and prayer are filled.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const toggleStatus = async (d: Devotional) => {
    try {
      await upsertDevotional(
        {
          title: d.title,
          dateLabel: d.dateLabel,
          publishedDate: d.publishedDate,
          bibleVerse: d.bibleVerse,
          bibleReference: d.bibleReference,
          translation: d.translation,
          reflection: d.reflection,
          application: d.application,
          prayer: d.prayer,
          author: d.author,
          status: d.status === 'published' ? 'archived' : 'published',
        },
        d.id
      );
    } catch {
      showToast('Could not change devotional status.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
            Devotionals ({devotionals.length})
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Publish or archive devotionals for the Quiet Time With God page.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white dark:bg-[#D4A42B] dark:text-[#080F1E]"
        >
          <Plus className="w-4 h-4" />
          New Devotional
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={(e) => void handleSubmit(e)}
          className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-semibold text-[#0F1F3D] dark:text-white">
              {editingId ? 'Edit Devotional' : 'Create Devotional'}
            </h3>
            <button type="button" onClick={() => setShowForm(false)} aria-label="Close form">
              <X className="w-4 h-4 text-slate-500" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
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
                Display Date
              </label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={LIMITS.shortLabel}
                value={form.dateLabel}
                onChange={(e) => setForm({ ...form, dateLabel: e.target.value })}
                placeholder="e.g. December 18, 2026"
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
                value={form.publishedDate}
                onChange={(e) => setForm({ ...form, publishedDate: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white tabular-nums"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Bible Reference
              </label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={LIMITS.scriptureRef}
                value={form.bibleReference}
                onChange={(e) => setForm({ ...form, bibleReference: e.target.value })}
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
                value={form.translation}
                onChange={(e) => setForm({ ...form, translation: e.target.value })}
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
                  setForm({ ...form, status: e.target.value === 'archived' ? 'archived' : 'published' })
                }
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              >
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Bible Verse Text
            </label>
            <textarea
              required
              minLength={5}
              maxLength={LIMITS.verseText}
              rows={2}
              value={form.bibleVerse}
              onChange={(e) => setForm({ ...form, bibleVerse: e.target.value })}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Reflection
            </label>
            <textarea
              required
              minLength={10}
              maxLength={LIMITS.reflection}
              rows={5}
              value={form.reflection}
              onChange={(e) => setForm({ ...form, reflection: e.target.value })}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Practical Application
              </label>
              <textarea
                required
                minLength={5}
                maxLength={LIMITS.application}
                rows={3}
                value={form.application}
                onChange={(e) => setForm({ ...form, application: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Prayer
              </label>
              <textarea
                required
                minLength={5}
                maxLength={LIMITS.prayer}
                rows={3}
                value={form.prayer}
                onChange={(e) => setForm({ ...form, prayer: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Author
            </label>
            <input
              type="text"
              maxLength={LIMITS.fullName}
              value={form.author}
              onChange={(e) => setForm({ ...form, author: e.target.value })}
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
              {editingId ? 'Save Changes' : 'Save Devotional'}
            </button>
          </div>
        </form>
      )}

      <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
        {devotionals.map((d) => (
          <div key={d.id} className="p-4 sm:p-5 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                <span className="text-[#8A6408] dark:text-[#E7C25A] font-medium">
                  {d.bibleReference}
                </span>
                {' · '}
                {d.dateLabel}
                {' · '}
                <span className={d.status === 'published' ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}>
                  {d.status === 'published' ? 'Published' : 'Archived'}
                </span>
              </p>
              <p className="text-sm font-semibold text-[#0F1F3D] dark:text-white truncate mt-0.5">
                {d.title}
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => void toggleStatus(d)}
                title={d.status === 'published' ? 'Archive' : 'Publish'}
                aria-label={d.status === 'published' ? 'Archive devotional' : 'Publish devotional'}
                className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
              >
                {d.status === 'published' ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => openEdit(d)}
                aria-label="Edit devotional"
                className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <ConfirmTrash
                confirming={confirmDeleteId === d.id}
                onRequest={() => setConfirmDeleteId(d.id)}
                onCancel={() => setConfirmDeleteId(null)}
                onConfirm={() => {
                  setConfirmDeleteId(null);
                  void deleteDevotional(d.id, d.isDefault).catch(() =>
                    showToast('Unable to delete devotional.', 'error')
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
