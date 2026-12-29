import { useState, type FormEvent } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { NEWS_CATEGORIES } from '../../constants/validation';
import { createOrUpdateNews, deleteNews } from '../../lib/repository';
import { formatReadableError } from '../../lib/firebase';
import type { NewsCategory, NewsItem } from '../../types';

interface AdminNewsTabProps {
  news: NewsItem[];
  onRefresh: () => Promise<void>;
}

export function AdminNewsTab({ news, onRefresh }: AdminNewsTabProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    title: '',
    category: 'Announcement' as NewsCategory,
    excerpt: '',
    body: '',
    publishedDate: 'March 2026',
    location: '',
    isDemo: false,
  });

  const startNew = () => {
    setEditingId(null);
    setForm({
      title: '',
      category: 'Announcement',
      excerpt: '',
      body: '',
      publishedDate: 'March 2026',
      location: '',
      isDemo: false,
    });
    setError('');
    setShowForm(true);
  };

  const startEdit = (item: NewsItem) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      category: item.category,
      excerpt: item.excerpt,
      body: item.body,
      publishedDate: item.publishedDate,
      location: item.location ?? '',
      isDemo: item.isDemo,
    });
    setError('');
    setShowForm(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.title.trim().length < 3 || form.excerpt.trim().length < 10 || form.body.trim().length < 10) {
      setError('Please complete title, excerpt (10+ chars), and body (10+ chars).');
      return;
    }
    setSaving(true);
    try {
      await createOrUpdateNews(editingId, {
        title: form.title,
        category: form.category,
        excerpt: form.excerpt,
        body: form.body,
        publishedDate: form.publishedDate,
        location: form.location || undefined,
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
          <h2 className="font-editorial text-2xl font-semibold text-[#0F172A]">News & Announcements</h2>
          <p className="text-sm text-[#475569]">Publish announcements, events, research releases, and activities.</p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0284C7] rounded-lg hover:bg-[#0369A1] cursor-pointer self-start"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>New Update</span>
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
            {editingId ? 'Edit Update' : 'Publish Update'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label htmlFor="news-title" className="block text-xs font-medium text-[#475569] mb-1">
                Title
              </label>
              <input
                id="news-title"
                type="text"
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-[#BAE6FD] rounded-lg bg-[#F0F9FF]"
              />
            </div>
            <div>
              <label htmlFor="news-cat" className="block text-xs font-medium text-[#475569] mb-1">
                Category
              </label>
              <select
                id="news-cat"
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as NewsCategory }))}
                className="w-full px-3 py-2 text-sm border border-[#BAE6FD] rounded-lg bg-[#F0F9FF]"
              >
                {NEWS_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="news-date" className="block text-xs font-medium text-[#475569] mb-1">
                Date label
              </label>
              <input
                id="news-date"
                type="text"
                value={form.publishedDate}
                onChange={(e) => setForm((f) => ({ ...f, publishedDate: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-[#BAE6FD] rounded-lg bg-[#F0F9FF]"
              />
            </div>
            <div>
              <label htmlFor="news-loc" className="block text-xs font-medium text-[#475569] mb-1">
                Location (optional)
              </label>
              <input
                id="news-loc"
                type="text"
                value={form.location}
                onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-[#BAE6FD] rounded-lg bg-[#F0F9FF]"
              />
            </div>
          </div>
          <div>
            <label htmlFor="news-excerpt" className="block text-xs font-medium text-[#475569] mb-1">
              Excerpt
            </label>
            <textarea
              id="news-excerpt"
              rows={2}
              value={form.excerpt}
              onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-[#BAE6FD] rounded-lg bg-[#F0F9FF]"
            />
          </div>
          <div>
            <label htmlFor="news-body" className="block text-xs font-medium text-[#475569] mb-1">
              Full Body
            </label>
            <textarea
              id="news-body"
              rows={5}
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
            <span>Label as demonstration post</span>
          </label>
          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0284C7] rounded-lg hover:bg-[#0369A1] cursor-pointer disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save Update'}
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
        {news.map((item) => (
          <div key={item.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs text-[#475569]">
                {item.category} · {item.publishedDate}
                {item.isDemo ? ' · Demo' : ''}
              </p>
              <h3 className="font-editorial text-lg font-semibold text-[#0F172A] truncate">
                {item.title}
              </h3>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => startEdit(item)}
                aria-label={`Edit news item ${item.title}`}
                className="p-2 text-[#475569] hover:text-[#0284C7] hover:bg-[#E0F2FE] rounded-lg cursor-pointer"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await deleteNews(item.id);
                    await onRefresh();
                  } catch (err) {
                    setError(formatReadableError(err));
                  }
                }}
                aria-label={`Delete news item ${item.title}`}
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
