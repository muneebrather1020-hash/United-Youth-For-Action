import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { FOCUS_AREA_NAMES, PROJECT_STATUSES } from '../constants/validation';
import { UN_SDGS } from '../constants/sdgs';
import { filterProjects } from '../utils/catalogFilters';
import { ResilientImage } from '../components/ResilientImage';
import { SdgInlineTags } from '../components/SdgInlineTags';
import { DetailModal } from '../components/DetailModal';
import { formatOrgLabel, usePageSeo } from '../components/SeoHead';
import type { ProjectItem } from '../types';

export function ProjectsPage() {
  const { settings, projects, catalogLoading } = useAppContext();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const focusArea = searchParams.get('focus') ?? 'All';
  const status = searchParams.get('status') ?? 'All';
  const sdgParam = searchParams.get('sdg');
  const sdg: number | 'all' =
    sdgParam && Number.isInteger(Number(sdgParam)) ? Number(sdgParam) : 'all';

  usePageSeo(
    `Our Projects — ${formatOrgLabel(settings.orgName, settings.orgShortMark)}`,
    'Browse SDG-aligned sustainability project frameworks, locations, statuses, and demonstration initiatives.'
  );

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'All' || value === 'all') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const filtered = useMemo(
    () => filterProjects(projects, { search, focusArea, status, sdg }),
    [projects, search, focusArea, status, sdg]
  );

  return (
    <div className="py-16 sm:py-20 bg-[#F0F9FF]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-medium text-[#0369A1] mb-3">Our Projects · Demonstration Catalog</p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#0F172A] leading-tight">
            Action frameworks aligned with the UN SDGs.
          </h1>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            Entries marked Demonstration Data are illustrative templates showing project structure, SDG mapping, and status tracking—not real completed achievements or verified partnerships.
          </p>
        </div>

        {/* Filters */}
        <div className="p-5 bg-white border border-[#BAE6FD] rounded-xl mb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5">
            <label htmlFor="projects-search" className="block text-xs font-medium text-[#475569] mb-1.5">
              Keyword search
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                id="projects-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search title, location, or theme..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg focus:border-[#0284C7] outline-none"
              />
            </div>
          </div>
          <div className="lg:col-span-3">
            <label htmlFor="projects-focus" className="block text-xs font-medium text-[#475569] mb-1.5">
              Focus area
            </label>
            <select
              id="projects-focus"
              value={focusArea}
              onChange={(e) => updateParam('focus', e.target.value)}
              className="w-full px-3 py-2 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg focus:border-[#0284C7] outline-none"
            >
              <option value="All">All focus areas</option>
              {FOCUS_AREA_NAMES.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>
          <div className="lg:col-span-2">
            <label htmlFor="projects-status" className="block text-xs font-medium text-[#475569] mb-1.5">
              Status
            </label>
            <select
              id="projects-status"
              value={status}
              onChange={(e) => updateParam('status', e.target.value)}
              className="w-full px-3 py-2 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg focus:border-[#0284C7] outline-none"
            >
              <option value="All">All statuses</option>
              {PROJECT_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
          <div className="lg:col-span-2">
            <label htmlFor="projects-sdg" className="block text-xs font-medium text-[#475569] mb-1.5">
              UN SDG
            </label>
            <select
              id="projects-sdg"
              value={sdg}
              onChange={(e) => updateParam('sdg', e.target.value)}
              className="w-full px-3 py-2 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg focus:border-[#0284C7] outline-none"
            >
              <option value="all">All 17 SDGs</option>
              {UN_SDGS.map((g) => (
                <option key={g.number} value={String(g.number)}>
                  SDG {g.number}: {g.shortTitle}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="text-xs text-[#475569] mb-6 font-mono tabular-nums">
          Showing {filtered.length} of {projects.length} projects
        </p>

        {catalogLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-96 bg-white border border-[#BAE6FD] rounded-xl animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center bg-white border border-[#BAE6FD] rounded-xl">
            <p className="text-sm text-[#475569]">No projects matched your current filters.</p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSearchParams({}, { replace: true });
              }}
              className="mt-4 text-sm font-semibold text-[#0284C7] hover:underline cursor-pointer"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((project) => (
              <article
                key={project.id}
                className="flex flex-col bg-white border border-[#BAE6FD] rounded-xl overflow-hidden"
              >
                <ResilientImage
                  src={project.imageUrl}
                  alt={project.title}
                  aspectClass="aspect-[4/3]"
                  fallbackTitle={project.title}
                />
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#475569]">
                    <span>{project.status}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.location}</span>
                    {project.isDemo && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#0369A1]">Demo Data</span>
                      </>
                    )}
                  </div>
                  <h2 className="mt-2.5 font-editorial text-xl font-semibold text-[#0F172A] leading-snug">
                    {project.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-[#475569] leading-relaxed flex-1">
                    {project.summary}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#BAE6FD] flex items-center justify-between gap-3">
                    <SdgInlineTags sdgNumbers={project.sdgNumbers} max={3} />
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="text-xs font-semibold text-[#0284C7] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      View details
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <DetailModal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ''}
        subtitle={
          selected
            ? `${selected.focusArea} · ${selected.status} · ${selected.location}${selected.isDemo ? ' · Demonstration Data' : ''}`
            : ''
        }
      >
        {selected && (
          <div className="space-y-5">
            <ResilientImage
              src={selected.imageUrl}
              alt={selected.title}
              aspectClass="aspect-[16/9]"
              className="rounded-lg border border-[#BAE6FD]"
              fallbackTitle={selected.title}
            />
            <SdgInlineTags sdgNumbers={selected.sdgNumbers} max={6} />
            <div className="text-[15px] text-[#334155] leading-relaxed whitespace-pre-line">
              {selected.description}
            </div>
          </div>
        )}
      </DetailModal>
    </div>
  );
}
