import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search } from 'lucide-react';
import { UN_SDGS } from '../constants/sdgs';
import { useAppContext } from '../context/AppContext';
import { formatOrgLabel, usePageSeo } from '../components/SeoHead';

export function SdgsDirectoryPage() {
  const { settings } = useAppContext();
  const [query, setQuery] = useState('');

  usePageSeo(
    `UN Sustainable Development Goals — ${formatOrgLabel(settings.orgName, settings.orgShortMark)}`,
    'Explore all 17 United Nations Sustainable Development Goals, their targets, youth action pathways, and aligned projects.'
  );

  const q = query.trim().toLowerCase();
  const filtered = UN_SDGS.filter(
    (g) =>
      !q ||
      g.title.toLowerCase().includes(q) ||
      g.summary.toLowerCase().includes(q) ||
      String(g.number) === q
  );

  return (
    <div className="py-16 sm:py-20 bg-[#F0F9FF]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#0369A1] mb-3">UN 2030 Agenda</p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#0F172A] leading-tight">
              The 17 Sustainable Development Goals
            </h1>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Select any goal below to open its dedicated detail page with key targets, youth action pathways, and related demonstration entries.
            </p>
          </div>
          <div className="w-full lg:w-80">
            <label htmlFor="sdg-search" className="sr-only">
              Search UN Sustainable Development Goals
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                id="sdg-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by goal number or keyword..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#BAE6FD] rounded-lg focus:border-[#0284C7] outline-none"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((goal) => (
            <Link
              key={goal.number}
              to={`/sdg/${goal.number}`}
              className="group bg-white border border-[#BAE6FD] rounded-xl overflow-hidden hover:border-[#0284C7] transition-colors flex flex-col"
            >
              <div
                className="px-5 py-4 flex items-center justify-between"
                style={{ backgroundColor: goal.color, color: goal.textColor }}
              >
                <span className="font-mono tabular-nums text-2xl font-semibold">
                  Goal {String(goal.number).padStart(2, '0')}
                </span>
                <ArrowUpRight className="w-5 h-5 opacity-80 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">{goal.title}</h2>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed flex-1">{goal.summary}</p>
                <p className="mt-4 text-xs font-semibold text-[#0284C7]">
                  Explore Goal {goal.number} details
                </p>
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-10 p-10 text-center bg-white border border-[#BAE6FD] rounded-xl">
            <p className="text-sm text-[#475569]">No goals matched “{query}”.</p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-4 text-sm font-semibold text-[#0284C7] hover:underline cursor-pointer"
            >
              Reset search
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
