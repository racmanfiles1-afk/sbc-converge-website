import React, { useEffect, useState } from 'react';
import { Loader2, Save } from 'lucide-react';
import { useChurchData } from '../../context/ChurchDataContext';
import type { SiteSettings } from '../../types';
import { LIMITS } from '../../types';
import { formatManilaDateTime, fromManilaLocalInput, toManilaLocalInput } from '../../utils/helpers';
import { ImageUploadField } from '../../components/ImageUploadField';

export function AdminHomepageTab() {
  const { settings, saveSiteSettings, showToast } = useChurchData();
  const [form, setForm] = useState<SiteSettings>(settings);
  const [countdownLocal, setCountdownLocal] = useState(() =>
    toManilaLocalInput(settings.countdownTargetIso)
  );
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(settings);
    setCountdownLocal(toManilaLocalInput(settings.countdownTargetIso));
  }, [settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveSiteSettings({
        ...form,
        countdownTargetIso: fromManilaLocalInput(countdownLocal),
      });
    } catch {
      showToast('Unable to save changes. Check that URLs use HTTPS and all required fields are filled.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="space-y-6 max-w-4xl">
      {/* Hero & Identity */}
      <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
            Homepage Hero & Identity
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Control the main banner headline, official tagline, church logo, and sanctuary hero image.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Church Name
            </label>
            <input
              type="text"
              required
              maxLength={LIMITS.churchName}
              value={form.churchName}
              onChange={(e) => setForm({ ...form, churchName: e.target.value })}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Official Tagline
            </label>
            <input
              type="text"
              required
              maxLength={LIMITS.tagline}
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Hero Headline
          </label>
          <input
            type="text"
            required
            maxLength={LIMITS.headline}
            value={form.headline}
            onChange={(e) => setForm({ ...form, headline: e.target.value })}
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Hero Subheadline
          </label>
          <textarea
            rows={2}
            required
            maxLength={LIMITS.subheadline}
            value={form.subheadline}
            onChange={(e) => setForm({ ...form, subheadline: e.target.value })}
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <ImageUploadField
            label="Church Logo"
            value={form.logoUrl}
            onChange={(url) => setForm({ ...form, logoUrl: url })}
            helperText="Displayed in navigation bar, hero, and footer."
          />
          <ImageUploadField
            label="Hero Sanctuary Photograph"
            value={form.heroImageUrl}
            onChange={(url) => setForm({ ...form, heroImageUrl: url })}
            helperText="Landscape photo recommended (min 1400px wide)."
          />
        </div>
      </div>

      {/* Countdown Timer */}
      <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
              Countdown Timer
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Always evaluated in Philippine Time (Asia/Manila, UTC+8).
            </p>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200 shrink-0 cursor-pointer">
            <input
              type="checkbox"
              checked={form.countdownEnabled}
              onChange={(e) => setForm({ ...form, countdownEnabled: e.target.checked })}
              className="w-4 h-4 rounded border-slate-300 accent-[#0F1F3D] dark:accent-[#D4A42B]"
            />
            Show on Homepage
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Event Title
            </label>
            <input
              type="text"
              maxLength={LIMITS.title}
              value={form.countdownTitle}
              onChange={(e) => setForm({ ...form, countdownTitle: e.target.value })}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Target Date & Time (Philippine Time)
            </label>
            <input
              type="datetime-local"
              value={countdownLocal}
              onChange={(e) => setCountdownLocal(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white tabular-nums"
            />
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              Preview: {formatManilaDateTime(fromManilaLocalInput(countdownLocal))} PHT
            </p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Subtitle
          </label>
          <input
            type="text"
            maxLength={240}
            value={form.countdownSubtitle}
            onChange={(e) => setForm({ ...form, countdownSubtitle: e.target.value })}
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Completed-Event Message
          </label>
          <textarea
            rows={2}
            maxLength={280}
            value={form.countdownCompletedMessage}
            onChange={(e) => setForm({ ...form, countdownCompletedMessage: e.target.value })}
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
          />
        </div>
      </div>

      {/* Latest Sunday Worship Video */}
      <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
            Latest Sunday Worship
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Featured Facebook Live recording displayed on the homepage.
          </p>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Facebook Live Video URL (HTTPS)
          </label>
          <input
            type="url"
            maxLength={LIMITS.url}
            value={form.featuredVideoUrl}
            onChange={(e) => setForm({ ...form, featuredVideoUrl: e.target.value })}
            placeholder="https://www.facebook.com/..."
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Video Title
            </label>
            <input
              type="text"
              maxLength={LIMITS.title}
              value={form.featuredVideoTitle}
              onChange={(e) => setForm({ ...form, featuredVideoTitle: e.target.value })}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Date / Label
            </label>
            <input
              type="text"
              maxLength={LIMITS.shortLabel}
              value={form.featuredVideoDate}
              onChange={(e) => setForm({ ...form, featuredVideoDate: e.target.value })}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
            />
          </div>
        </div>
      </div>

      {/* Lead Pastor Profile */}
      <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
            Lead Pastor Profile
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Shown on the About Us and Contact pages.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              required
              maxLength={LIMITS.fullName}
              value={form.pastorName}
              onChange={(e) => setForm({ ...form, pastorName: e.target.value })}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Designation
            </label>
            <input
              type="text"
              required
              maxLength={LIMITS.fullName}
              value={form.pastorTitle}
              onChange={(e) => setForm({ ...form, pastorTitle: e.target.value })}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Facebook Profile URL (HTTPS)
          </label>
          <input
            type="url"
            maxLength={LIMITS.url}
            value={form.pastorFacebookUrl}
            onChange={(e) => setForm({ ...form, pastorFacebookUrl: e.target.value })}
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
          />
        </div>

        <ImageUploadField
          label="Pastor Photograph"
          value={form.pastorPhotoUrl}
          onChange={(url) => setForm({ ...form, pastorPhotoUrl: url })}
          helperText="Portrait photo recommended. Leave empty to display the default church seal portrait frame."
        />

        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Short Biography
          </label>
          <textarea
            rows={4}
            maxLength={3000}
            value={form.pastorBio}
            onChange={(e) => setForm({ ...form, pastorBio: e.target.value })}
            placeholder="Write a brief biography when ready…"
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
          />
        </div>
      </div>

      <div className="flex items-center justify-end gap-3">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] dark:hover:bg-[#E7C25A] transition-colors disabled:opacity-60"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {saving ? 'Saving…' : 'Save Homepage & Profile'}
        </button>
      </div>
    </form>
  );
}
