import { useState, type FormEvent } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { FOCUS_AREA_NAMES, PROJECT_STATUSES, validateSdgSelection } from '../../constants/validation';
import { parseSdgNumbersInput } from '../../utils/catalogFilters';
import { createOrUpdateProject, deleteProject } from '../../lib/repository';
import { formatReadableError } from '../../lib/firebase';
import { MEDIA } from '../../constants/media';
import type { ProjectItem, ProjectStatus } from '../../types';

interface AdminProjectsTabProps {
  projects: ProjectItem[];
  onRefresh: () => Promise<void>;
}

const IMAGE_PRESETS = [
  { label: 'Watershed Reforestation', value: MEDIA.reforestation },
  { label: 'Community Solar', value: MEDIA.solar },
  { label: 'River Water Quality', value: MEDIA.cleanWater },
  { label: 'Urban Agroecology', value: MEDIA.urbanGarden },
  { label: 'Youth Research Studio', value: MEDIA.about },
];

export function AdminProjectsTab({ projects, onRefresh }: AdminProjectsTabProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    title: '',
    summary: '',
    description: '',
    sdgInput: '13, 15',
    location: '',
    status: 'Proposed Concept' as ProjectStatus,
    focusArea: FOCUS_AREA_NAMES[0] as string,
    imageUrl: MEDIA.reforestation as string,
    isDemo: false,
  });

  const startNew = () => {
    setEditingId(null);
    setForm({
      title: '',
      summary: '',
      description: '',
      sdgInput: '13',
      location: '',
      status: 'Proposed Concept',
      focusArea: FOCUS_AREA_NAMES[0],
      imageUrl: MEDIA.reforestation,
      isDemo: false,
    });
    setError('');
    setShowForm(true);
  };

  const startEdit = (item: ProjectItem) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      summary: item.summary,
      description: item.description,
      sdgInput: item.sdgNumbers.join(', '),
      location: item.location,
      status: item.status,
      focusArea: item.focusArea,
      imageUrl: item.imageUrl ?? '',
      isDemo: item.isDemo,
    });
    setError('');
    setShowForm(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    const sdgNumbers = parseSdgNumbersInput(form.sdgInput);
    const sdgErr = validateSdgSelection(sdgNumbers);
    if (form.title.trim().length < 3) {
      setError('Project title must be at least 3 characters.');
      return;
    }
    if (form.summary.trim().length < 10) {
      setError('Summary must be at least 10 characters.');
      return;
    }
    if (form.description.trim().length < 10) {
      setError('Description must be at least 10 characters.');
      return;
    }
    if (form.location.trim().length < 2) {
      setError('Please enter a location.');
      return;
    }
    if (sdgErr) {
      setError(sdgErr);
      return;
    }

    setSaving(true);
    try {
      await createOrUpdateProject(editingId, {
        title: form.title,
        summary: form.summary,
        description: form.description,
        sdgNumbers,
        location: form.location,
        status: form.status,
        focusArea: form.focusArea,
        imageUrl: form.imageUrl || undefined,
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

  const handleDelete = async (id: string) => {
    setError('');
    try {
      await deleteProject(id);
      await onRefresh();
    } catch (err) {
      setError(formatReadableError(err));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-2xl font-semibold text-[#0F172A]">Manage Projects</h2>
          <p className="text-sm text-[#475569]">
            Add, update, or archive SDG-aligned projects displayed across the public site.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0284C7] rounded-lg hover:bg-[#0369A1] transition-colors cursor-pointer self-start"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add Project</span>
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
            {editingId ? 'Edit Project' : 'New Project'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="proj-title" className="block text-xs font-medium text-[#475569] mb-1">
                Title
              </label>
              <input
                id="proj-title"
                type="text"
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-[#BAE6FD] rounded-lg bg-[#F0F9FF]"
              />
            </div>
            <div>
              <label htmlFor="proj-location" className="block text-xs font-medium text-[#475569] mb-1">
                Location
              </label>
              <input
                id="proj-location"
                type="text"
                value={form.location}
                onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-[#BAE6FD] rounded-lg bg-[#F0F9FF]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="proj-status" className="block text-xs font-medium text-[#475569] mb-1">
                Status
              </label>
              <select
                id="proj-status"
                value={form.status}
                onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as ProjectStatus }))}
                className="w-full px-3 py-2 text-sm border border-[#BAE6FD] rounded-lg bg-[#F0F9FF]"
              >
                {PROJECT_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="proj-focus" className="block text-xs font-medium text-[#475569] mb-1">
                Focus Area
              </label>
              <select
                id="proj-focus"
                value={form.focusArea}
                onChange={(e) => setForm((f) => ({ ...f, focusArea: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-[#BAE6FD] rounded-lg bg-[#F0F9FF]"
              >
                {FOCUS_AREA_NAMES.map((fa) => (
                  <option key={fa} value={fa}>
                    {fa}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="proj-sdgs" className="block text-xs font-medium text-[#475569] mb-1">
                SDG Numbers (comma-separated, max 6)
              </label>
              <input
                id="proj-sdgs"
                type="text"
                value={form.sdgInput}
                onChange={(e) => setForm((f) => ({ ...f, sdgInput: e.target.value }))}
                placeholder="e.g., 13, 15, 6"
                className="w-full px-3 py-2 text-sm border border-[#BAE6FD] rounded-lg bg-[#F0F9FF]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="proj-summary" className="block text-xs font-medium text-[#475569] mb-1">
              Short Summary
            </label>
            <textarea
              id="proj-summary"
              rows={2}
              value={form.summary}
              onChange={(e) => setForm((f) => ({ ...f, summary: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-[#BAE6FD] rounded-lg bg-[#F0F9FF]"
            />
          </div>

          <div>
            <label htmlFor="proj-desc" className="block text-xs font-medium text-[#475569] mb-1">
              Full Description
            </label>
            <textarea
              id="proj-desc"
              rows={4}
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-[#BAE6FD] rounded-lg bg-[#F0F9FF]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
            <div>
              <label htmlFor="proj-image" className="block text-xs font-medium text-[#475569] mb-1">
                Image preset
              </label>
              <select
                id="proj-image"
                value={form.imageUrl}
                onChange={(e) => setForm((f) => ({ ...f, imageUrl: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-[#BAE6FD] rounded-lg bg-[#F0F9FF]"
              >
                <option value="">No image (styled fallback)</option>
                {IMAGE_PRESETS.map((p) => (
                  <option key={p.label} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
            <label className="inline-flex items-center gap-2 text-sm text-[#0F172A] py-2">
              <input
                type="checkbox"
                checked={form.isDemo}
                onChange={(e) => setForm((f) => ({ ...f, isDemo: e.target.checked }))}
              />
              <span>Label as demonstration data</span>
            </label>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0284C7] rounded-lg hover:bg-[#0369A1] cursor-pointer disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save Project'}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-5 py-2.5 text-sm font-medium text-[#475569] border border-[#BAE6FD] rounded-lg hover:text-[#0F172A] cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-[#BAE6FD] rounded-xl divide-y divide-[#BAE6FD]">
        {projects.map((p) => (
          <div key={p.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs text-[#475569]">
                {p.status} · {p.location} · SDGs {p.sdgNumbers.join(', ')}
                {p.isDemo ? ' · Demo' : ''}
              </p>
              <h3 className="font-editorial text-lg font-semibold text-[#0F172A] truncate">
                {p.title}
              </h3>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => startEdit(p)}
                aria-label={`Edit project ${p.title}`}
                className="p-2 text-[#475569] hover:text-[#0284C7] hover:bg-[#E0F2FE] rounded-lg cursor-pointer"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(p.id)}
                aria-label={`Delete project ${p.title}`}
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
