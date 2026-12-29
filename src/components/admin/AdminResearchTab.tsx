import { useState, type FormEvent } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { PUBLICATION_CATEGORIES, validateSdgSelection } from '../../constants/validation';
import { parseSdgNumbersInput } from '../../utils/catalogFilters';
import { createOrUpdatePublication, deletePublication } from '../../lib/repository';
import { formatReadableError } from '../../lib/firebase';
import type { PublicationCategory, PublicationItem } from '../../types';

interface AdminResearchTabProps {
  publications: PublicationItem[];
  onRefresh: () => Promise<void>;
}

export function AdminResearchTab({ publications, onRefresh }: AdminResearchTabProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    title: '',
    category: 'Policy Brief' as PublicationCategory,
    authors: '',
    abstract: '',
    body: '',
    sdgInput: '13',
    publishedDate: 'March 2026',
    readTimeMinutes: 6,
    isDemo: false,
  });

  const startNew = () => {
    setEditingId(null);
    setForm({
      title: '',
      category: 'Policy Brief',
      authors: '',
      abstract: '',
      body: '',
      sdgInput: '13',
      publishedDate: 'March 2026',
      readTimeMinutes: 6,
      isDemo: false,
    });
    setError('');
    setShowForm(true);
  };

  const startEdit = (pub: PublicationItem) => {
    setEditingId(pub.id);
    setForm({
      title: pub.title,
      category: pub.category,
      authors: pub.authors,
      abstract: pub.abstract,
      body: pub.body,
      sdgInput: pub.sdgNumbers.join(', '),
      publishedDate: pub.publishedDate,
      readTimeMinutes: pub.readTimeMinutes,
      isDemo: pub.isDemo,
    });
    setError('');
    setShowForm(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    const sdgNumbers = parseSdgNumbersInput(form.sdgInput);
    const sdgErr = validateSdgSelection(sdgNumbers);
    if (form.title.trim().length < 3 || form.authors.trim().length < 2) {
      setError('Please enter both a publication title and author name.');
      return;
    }
    if (form.abstract.trim().length < 10 || form.body.trim().length < 10) {
      setError('Abstract and body content must each be at least 10 characters.');
      return;
    }
    if (sdgErr) {
      setError(sdgErr);
      return;
    }

    setSaving(true);
    try {
      await createOrUpdatePublication(editingId, {
        title: form.title,
        category: form.category,
        authors: form.authors,
        abstract: form.abstract,
        body: form.body,
        sdgNumbers,
        publishedDate: form.publishedDate,
        readTimeMinutes: form.readTimeMinutes,
        isDemo: form.isDemo,
      });
      await onRefresh();
      setShowForm(false);
    } catch (err) {
      setError(formatReadableError(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-2xl font-semibold text-[#0F172A]">
            Research & Publications
          </h2>
          <p className="text-sm text-[#475569]">
            Publish, edit, or remove research articles, policy briefs, reports, and perspectives.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0284C7] rounded-lg hover:bg-[#0369A1] cursor-pointer self-start"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Publish Research</span>
        </button>
      </div>

      {error && (
        <p className="p-3 text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg" role="alert">
          {error}
        </p>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="p-6 bg-white border border-[#BAE6FD] rounded-xl space-y-4">
          <h3 className="font-editorial text-xl font-semibold text-[#0F172A]">
            {editingId ? 'Edit Publication' : 'New Publication'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="pub-title" className="block text-xs font-medium text-[#475569] mb-1">
                Title
              </label>
              <input
                id="pub-title"
                type="text"
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-[#BAE6FD] rounded-lg bg-[#F0F9FF]"
              />
            </div>
            <div>
              <label htmlFor="pub-authors" className="block text-xs font-medium text-[#475569] mb-1">
                Authors
              </label>
              <input
                id="pub-authors"
                type="text"
                value={form.authors}
                onChange={(e) => setForm((f) => ({ ...f, authors: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-[#BAE6FD] rounded-lg bg-[#F0F9FF]"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label htmlFor="pub-cat" className="block text-xs font-medium text-[#475569] mb-1">
                Category
              </label>
              <select
                id="pub-cat"
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as PublicationCategory }))}
                className="w-full px-3 py-2 text-sm border border-[#BAE6FD] rounded-lg bg-[#F0F9FF]"
              >
                {PUBLICATION_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="pub-date" className="block text-xs font-medium text-[#475569] mb-1">
                Date label
              </label>
              <input
                id="pub-date"
                type="text"
                value={form.publishedDate}
                onChange={(e) => setForm((f) => ({ ...f, publishedDate: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-[#BAE6FD] rounded-lg bg-[#F0F9FF]"
              />
            </div>
            <div>
              <label htmlFor="pub-read" className="block text-xs font-medium text-[#475569] mb-1">
                Read time (min)
              </label>
              <input
                id="pub-read"
                type="number"
                min={1}
                max={180}
                value={form.readTimeMinutes}
                onChange={(e) => setForm((f) => ({ ...f, readTimeMinutes: Number(e.target.value) }))}
                className="w-full px-3 py-2 text-sm border border-[#BAE6FD] rounded-lg bg-[#F0F9FF]"
              />
            </div>
            <div>
              <label htmlFor="pub-sdgs" className="block text-xs font-medium text-[#475569] mb-1">
                SDG Numbers
              </label>
              <input
                id="pub-sdgs"
                type="text"
                value={form.sdgInput}
                onChange={(e) => setForm((f) => ({ ...f, sdgInput: e.target.value }))}
                placeholder="13, 11"
                className="w-full px-3 py-2 text-sm border border-[#BAE6FD] rounded-lg bg-[#F0F9FF]"
              />
            </div>
          </div>
          <div>
            <label htmlFor="pub-abstract" className="block text-xs font-medium text-[#475569] mb-1">
              Abstract
            </label>
            <textarea
              id="pub-abstract"
              rows={2}
              value={form.abstract}
              onChange={(e) => setForm((f) => ({ ...f, abstract: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-[#BAE6FD] rounded-lg bg-[#F0F9FF]"
            />
          </div>
          <div>
            <label htmlFor="pub-body" className="block text-xs font-medium text-[#475569] mb-1">
              Full Content
            </label>
            <textarea
              id="pub-body"
              rows={6}
              value={form.body}
              onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-[#BAE6FD] rounded-lg bg-[#F0F9FF]"
            />
          </div>
          <label className="inline-flex items-center gap-2 text-sm text-[#0F172A]">
            <input
              type="checkbox"
              checked={form.isDemo}
              onChange={(e) => setForm((f) => ({ ...f, isDemo: e.target.checked }))}
            />
            <span>Label as demonstration entry</span>
          </label>
          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0284C7] rounded-lg hover:bg-[#0369A1] cursor-pointer disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save Publication'}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-5 py-2.5 text-sm font-medium text-[#475569] border border-[#BAE6FD] rounded-lg cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-[#BAE6FD] rounded-xl divide-y divide-[#BAE6FD]">
        {publications.map((pub) => (
          <div key={pub.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs text-[#475569]">
                {pub.category} · {pub.publishedDate} · SDGs {pub.sdgNumbers.join(', ')}
                {pub.isDemo ? ' · Demo' : ''}
              </p>
              <h3 className="font-editorial text-lg font-semibold text-[#0F172A] truncate">
                {pub.title}
              </h3>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => startEdit(pub)}
                aria-label={`Edit publication ${pub.title}`}
                className="p-2 text-[#475569] hover:text-[#0284C7] hover:bg-[#E0F2FE] rounded-lg cursor-pointer"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await deletePublication(pub.id);
                    await onRefresh();
                  } catch (err) {
                    setError(formatReadableError(err));
                  }
                }}
                aria-label={`Delete publication ${pub.title}`}
                className="p-2 text-[#475569] hover:text-red-700 hover:bg-red-50 rounded-lg cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
