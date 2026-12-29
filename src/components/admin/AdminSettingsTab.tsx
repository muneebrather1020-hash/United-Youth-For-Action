import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { isValidEmailAddress } from '../../constants/validation';
import { saveSiteSettings } from '../../lib/repository';
import { formatReadableError } from '../../lib/firebase';
import type { SiteSettings } from '../../types';

interface AdminSettingsTabProps {
  settings: SiteSettings;
  onRefresh: () => Promise<void>;
}

export function AdminSettingsTab({ settings, onRefresh }: AdminSettingsTabProps) {
  const [form, setForm] = useState<SiteSettings>({ ...settings });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSaved(false);
    if (form.orgName.trim().length < 2) {
      setError('Organization name must be at least 2 characters.');
      return;
    }
    if (!isValidEmailAddress(form.contactEmail)) {
      setError('Please enter a valid contact email address.');
      return;
    }
    setSaving(true);
    try {
      await saveSiteSettings(form);
      await onRefresh();
      setSaved(true);
    } catch (err) {
      setError(formatReadableError(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 sm:p-8 bg-white border border-[#BAE6FD] rounded-xl space-y-5 max-w-4xl">
      <div>
        <h2 className="font-editorial text-2xl font-semibold text-[#0F172A]">
          Organization Identity & Site Content
        </h2>
        <p className="text-sm text-[#475569] mt-1">
          Rename the organization, update hero messaging, mission/vision copy, contact email, and social channels. Changes apply across the entire public website immediately.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <label htmlFor="set-orgname" className="block text-xs font-medium text-[#475569] mb-1">
            Organization Name (Editable)
          </label>
          <input
            id="set-orgname"
            type="text"
            value={form.orgName}
            onChange={(e) => setForm((f) => ({ ...f, orgName: e.target.value }))}
            className="w-full px-3.5 py-2 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg"
          />
        </div>
        <div>
          <label htmlFor="set-mark" className="block text-xs font-medium text-[#475569] mb-1">
            Short Monogram
          </label>
          <input
            id="set-mark"
            type="text"
            value={form.orgShortMark}
            onChange={(e) => setForm((f) => ({ ...f, orgShortMark: e.target.value }))}
            className="w-full px-3.5 py-2 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg"
          />
        </div>
      </div>

      <div>
        <label htmlFor="set-headline" className="block text-xs font-medium text-[#475569] mb-1">
          Hero Headline
        </label>
        <input
          id="set-headline"
          type="text"
          value={form.heroHeadline}
          onChange={(e) => setForm((f) => ({ ...f, heroHeadline: e.target.value }))}
          className="w-full px-3.5 py-2 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg"
        />
      </div>

      <div>
        <label htmlFor="set-subheading" className="block text-xs font-medium text-[#475569] mb-1">
          Hero Subheading
        </label>
        <textarea
          id="set-subheading"
          rows={2}
          value={form.heroSubheading}
          onChange={(e) => setForm((f) => ({ ...f, heroSubheading: e.target.value }))}
          className="w-full px-3.5 py-2 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="set-mission" className="block text-xs font-medium text-[#475569] mb-1">
            Mission Statement
          </label>
          <textarea
            id="set-mission"
            rows={4}
            value={form.missionStatement}
            onChange={(e) => setForm((f) => ({ ...f, missionStatement: e.target.value }))}
            className="w-full px-3.5 py-2 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg"
          />
        </div>
        <div>
          <label htmlFor="set-vision" className="block text-xs font-medium text-[#475569] mb-1">
            Vision Statement
          </label>
          <textarea
            id="set-vision"
            rows={4}
            value={form.visionStatement}
            onChange={(e) => setForm((f) => ({ ...f, visionStatement: e.target.value }))}
            className="w-full px-3.5 py-2 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="set-email" className="block text-xs font-medium text-[#475569] mb-1">
            Public Contact Email
          </label>
          <input
            id="set-email"
            type="email"
            value={form.contactEmail}
            onChange={(e) => setForm((f) => ({ ...f, contactEmail: e.target.value }))}
            className="w-full px-3.5 py-2 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg"
          />
        </div>
        <div>
          <label htmlFor="set-hq" className="block text-xs font-medium text-[#475569] mb-1">
            Footer Descriptor Note
          </label>
          <input
            id="set-hq"
            type="text"
            value={form.headquartersNote ?? ''}
            onChange={(e) => setForm((f) => ({ ...f, headquartersNote: e.target.value }))}
            className="w-full px-3.5 py-2 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="set-linkedin" className="block text-xs font-medium text-[#475569] mb-1">
            LinkedIn URL
          </label>
          <input
            id="set-linkedin"
            type="url"
            value={form.socialLinkedIn ?? ''}
            onChange={(e) => setForm((f) => ({ ...f, socialLinkedIn: e.target.value }))}
            className="w-full px-3.5 py-2 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg"
          />
        </div>
        <div>
          <label htmlFor="set-x" className="block text-xs font-medium text-[#475569] mb-1">
            X / Twitter URL
          </label>
          <input
            id="set-x"
            type="url"
            value={form.socialX ?? ''}
            onChange={(e) => setForm((f) => ({ ...f, socialX: e.target.value }))}
            className="w-full px-3.5 py-2 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg"
          />
        </div>
        <div>
          <label htmlFor="set-ig" className="block text-xs font-medium text-[#475569] mb-1">
            Instagram URL
          </label>
          <input
            id="set-ig"
            type="url"
            value={form.socialInstagram ?? ''}
            onChange={(e) => setForm((f) => ({ ...f, socialInstagram: e.target.value }))}
            className="w-full px-3.5 py-2 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg"
          />
        </div>
        <div>
          <label htmlFor="set-yt" className="block text-xs font-medium text-[#475569] mb-1">
            YouTube URL
          </label>
          <input
            id="set-yt"
            type="url"
            value={form.socialYouTube ?? ''}
            onChange={(e) => setForm((f) => ({ ...f, socialYouTube: e.target.value }))}
            className="w-full px-3.5 py-2 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg"
          />
        </div>
      </div>

      {error && (
        <p className="p-3 text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg" role="alert">
          {error}
        </p>
      )}
      {saved && (
        <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0284C7]" role="status">
          <Check className="w-4 h-4" aria-hidden="true" />
          <span>Settings saved and published.</span>
        </p>
      )}

      <div>
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 text-sm font-semibold text-white bg-[#0284C7] rounded-lg hover:bg-[#0369A1] cursor-pointer disabled:opacity-60"
        >
          {saving ? 'Saving changes...' : 'Save Site Content'}
        </button>
      </div>
    </form>
  );
}
