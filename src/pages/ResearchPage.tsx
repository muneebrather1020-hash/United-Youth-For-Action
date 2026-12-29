import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookOpen, Search } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { PUBLICATION_CATEGORIES } from '../constants/validation';
import { UN_SDGS } from '../constants/sdgs';
import { filterPublications } from '../utils/catalogFilters';
import { SdgInlineTags } from '../components/SdgInlineTags';
import { DetailModal } from '../components/DetailModal';
import { formatOrgLabel, usePageSeo } from '../components/SeoHead';
import type { PublicationCategory, PublicationItem } from '../types';

export function ResearchPage() {
  const { settings, publications, catalogLoading } = useAppContext();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<PublicationCategory | 'All'>('All');
  const [selected, setSelected] = useState<PublicationItem | null>(null);

  const sdgParam = searchParams.get('sdg');
  const sdg: number | 'all' =
    sdgParam && Number.isInteger(Number(sdgParam)) ? Number(sdgParam) : 'all';

  usePageSeo(
    `Research & Publications — ${formatOrgLabel(settings.orgName, settings.orgShortMark)}`,
    'Search our open sustainability research library featuring climate research, policy briefs, reports, articles, youth perspectives, and development studies.'
  );

  const filtered = useMemo(
    () => filterPublications(publications, { search, category, sdg }),
    [publications, search, category, sdg]
  );

  return (
    <div className="py-16 sm:py-20 bg-[#F0F9FF]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-medium text-[#0369A1] mb-3">Research Library · Sample Templates</p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#0F172A] leading-tight">
            Research & Publications
          </h1>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            Search across climate research, sustainability reports, policy briefs, research articles, youth perspectives, and development studies. Sample entries are clearly marked as demonstration content.
          </p>
        </div>

        {/* Search & Category Tabs */}
        <div className="p-5 bg-white border border-[#BAE6FD] rounded-xl mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-8">
              <label htmlFor="research-search" className="block text-xs font-medium text-[#475569] mb-1.5">
                Search publications
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  id="research-search"
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by title, author, abstract, or topic..."
                  className="w-full pl-10 pr-4 py-2 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg focus:border-[#0284C7] outline-none"
                />
              </div>
            </div>
            <div className="md:col-span-4">
              <label htmlFor="research-sdg" className="block text-xs font-medium text-[#475569] mb-1.5">
                Filter by UN SDG
              </label>
              <select
                id="research-sdg"
                value={sdg}
                onChange={(e) => {
                  const next = new URLSearchParams(searchParams);
                  if (e.target.value === 'all') next.delete('sdg');
                  else next.set('sdg', e.target.value);
                  setSearchParams(next, { replace: true });
                }}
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

          <div
            role="tablist"
            aria-label="Publication categories"
            className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#BAE6FD]"
          >
            {(['All', ...PUBLICATION_CATEGORIES] as const).map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0284C7] text-white'
                      : 'bg-[#E0F2FE] text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-xs text-[#475569] mb-5 font-mono tabular-nums">
          {filtered.length} publication{filtered.length === 1 ? '' : 's'} found
        </p>

        {catalogLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-36 bg-white border border-[#BAE6FD] rounded-xl animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center bg-white border border-[#BAE6FD] rounded-xl">
            <p className="text-sm text-[#475569]">No publications match your search criteria.</p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setCategory('All');
                setSearchParams({}, { replace: true });
              }}
              className="mt-4 text-sm font-semibold text-[#0284C7] hover:underline cursor-pointer"
            >
              Reset library filters
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#BAE6FD] bg-white border border-[#BAE6FD] rounded-xl">
            {filtered.map((pub) => (
              <article
                key={pub.id}
                className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-start justify-between gap-6"
              >
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#475569]">
                    <span className="font-medium text-[#0369A1]">{pub.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{pub.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{pub.readTimeMinutes} min read</span>
                    {pub.isDemo && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#0369A1]">Demonstration Entry</span>
                      </>
                    )}
                  </div>
                  <h2 className="mt-2 font-editorial text-2xl font-semibold text-[#0F172A] leading-snug">
                    {pub.title}
                  </h2>
                  <p className="mt-1.5 text-xs text-[#64748B]">By {pub.authors}</p>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                    {pub.abstract}
                  </p>
                  <div className="mt-4">
                    <SdgInlineTags sdgNumbers={pub.sdgNumbers} max={5} />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(pub)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0284C7] border border-[#BAE6FD] rounded-lg hover:border-[#0284C7] hover:bg-[#F0F9FF] transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Read publication</span>
                </button>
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
            ? `${selected.category} · ${selected.publishedDate} · ${selected.readTimeMinutes} min read${selected.isDemo ? ' · Demonstration Entry' : ''}`
            : ''
        }
      >
        {selected && (
          <div className="space-y-5">
            <p className="text-sm text-[#475569]">Authors: {selected.authors}</p>
            <SdgInlineTags sdgNumbers={selected.sdgNumbers} max={6} />
            <p className="text-[15px] text-[#0F172A] font-medium leading-relaxed border-y border-[#BAE6FD] py-4">
              {selected.abstract}
            </p>
            <div className="text-[15px] text-[#334155] leading-relaxed whitespace-pre-line">
              {selected.body}
            </div>
          </div>
        )}
      </DetailModal>
    </div>
  );
}
