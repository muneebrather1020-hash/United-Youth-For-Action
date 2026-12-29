import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { NEWS_CATEGORIES } from '../constants/validation';
import { DetailModal } from '../components/DetailModal';
import { formatOrgLabel, usePageSeo } from '../components/SeoHead';
import type { NewsCategory, NewsItem } from '../types';

export function NewsPage() {
  const { settings, news } = useAppContext();
  const [category, setCategory] = useState<NewsCategory | 'All'>('All');
  const [selected, setSelected] = useState<NewsItem | null>(null);

  const brandLabel = formatOrgLabel(settings.orgName, settings.orgShortMark);

  usePageSeo(
    `Latest News & Updates — ${brandLabel}`,
    `Announcements, events, research updates, and community activities from ${brandLabel}.`
  );

  const filtered = news.filter((item) => category === 'All' || item.category === category);

  return (
    <div className="py-16 sm:py-20 bg-[#F0F9FF]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-medium text-[#0369A1] mb-3">Latest News & Updates</p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#0F172A] leading-tight">
            Announcements, events & research notes.
          </h1>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            Follow platform updates, open seminars, and research releases. Sample entries are clearly marked as demonstration posts until replaced by administrators.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 mb-8">
          {(['All', ...NEWS_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                category === cat
                  ? 'bg-[#0284C7] text-white'
                  : 'bg-white border border-[#BAE6FD] text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="p-7 bg-white border border-[#BAE6FD] rounded-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#475569]">
                  <span className="font-medium text-[#0369A1]">{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.publishedDate}</span>
                  {item.location && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{item.location}</span>
                    </>
                  )}
                  {item.isDemo && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#0369A1]">Demonstration</span>
                    </>
                  )}
                </div>
                <h2 className="mt-3 font-editorial text-2xl font-semibold text-[#0F172A] leading-snug">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                  {item.excerpt}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0F172A] cursor-pointer self-start"
              >
                <span>Read full update</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="p-12 text-center bg-white border border-[#BAE6FD] rounded-xl text-sm text-[#475569]">
            No updates found in this category.
          </div>
        )}
      </div>

      <DetailModal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ''}
        subtitle={
          selected
            ? `${selected.category} · ${selected.publishedDate}${selected.location ? ` · ${selected.location}` : ''}${selected.isDemo ? ' · Demonstration Post' : ''}`
            : ''
        }
      >
        {selected && (
          <div className="text-[15px] text-[#334155] leading-relaxed whitespace-pre-line">
            {selected.body}
          </div>
        )}
      </DetailModal>
    </div>
  );
}
