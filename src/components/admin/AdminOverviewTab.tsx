import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Database } from 'lucide-react';
import { summarizeAnalytics } from '../../utils/catalogFilters';
import type {
  ContactMessage,
  MembershipApplication,
  PageViewRecord,
  ProjectItem,
  PublicationItem,
} from '../../types';

interface AdminOverviewTabProps {
  projects: ProjectItem[];
  publications: PublicationItem[];
  applications: MembershipApplication[];
  messages: ContactMessage[];
  newsletterCount: number;
  pageViews: PageViewRecord[];
  usingFallbackCatalog: boolean;
  onSeedDemo: () => Promise<void>;
  seeding: boolean;
}

export function AdminOverviewTab({
  projects,
  publications,
  applications,
  messages,
  newsletterCount,
  pageViews,
  usingFallbackCatalog,
  onSeedDemo,
  seeding,
}: AdminOverviewTabProps) {
  const analytics = summarizeAnalytics({
    projects,
    publications,
    applications,
    messages,
    newsletterCount,
    pageViews,
  });

  const kpis = [
    { label: 'Published Projects', value: analytics.totals.projects },
    { label: 'Research Entries', value: analytics.totals.publications },
    { label: 'Membership Applications', value: analytics.totals.applications },
    { label: 'Pending Reviews', value: analytics.totals.pendingApplications },
    { label: 'Unread Inquiries', value: analytics.totals.unreadMessages },
    { label: 'Newsletter Subscribers', value: analytics.totals.newsletterSubscribers },
    { label: 'Recorded Page Views', value: analytics.totals.pageViews },
  ];

  return (
    <div className="space-y-8">
      {usingFallbackCatalog && (
        <div className="p-6 bg-[#E0F2FE] border border-[#BAE6FD] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="font-editorial text-lg font-semibold text-[#0F172A]">
              Initialize sample catalog in Firestore
            </h2>
            <p className="mt-1 text-sm text-[#475569] leading-relaxed">
              Your database collections are currently empty. You can load the clearly labeled demonstration projects, research entries, news posts, and default settings into Firestore to begin editing them live.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void onSeedDemo()}
            disabled={seeding}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0284C7] rounded-lg hover:bg-[#0369A1] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            <Database className="w-4 h-4" aria-hidden="true" />
            <span>{seeding ? 'Loading samples...' : 'Load Sample Data'}</span>
          </button>
        </div>
      )}

      {/* Real Computed KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="p-5 bg-white border border-[#BAE6FD] rounded-xl">
            <p className="font-mono tabular-nums text-2xl font-semibold text-[#0369A1]">
              {kpi.value}
            </p>
            <p className="mt-1 text-xs text-[#475569]">{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 bg-white border border-[#BAE6FD] rounded-xl">
          <h2 className="font-editorial text-lg font-semibold text-[#0F172A]">
            Most Visited Pages
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5 mb-5">
            Derived from non-PII session-scoped page views stored in Firestore.
          </p>
          {analytics.topPages.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-sm text-[#64748B] border border-dashed border-[#BAE6FD] rounded-lg">
              No page views recorded yet.
            </div>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics.topPages} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E0F2FE" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#475569' }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#475569' }} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#0284C7" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="p-6 bg-white border border-[#BAE6FD] rounded-xl">
          <h2 className="font-editorial text-lg font-semibold text-[#0F172A]">
            Applications by Focus Area
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5 mb-5">
            Live breakdown of submitted membership registrations.
          </p>
          {analytics.applicationsByInterest.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-sm text-[#64748B] border border-dashed border-[#BAE6FD] rounded-lg">
              No membership applications submitted yet.
            </div>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={analytics.applicationsByInterest}
                  layout="vertical"
                  margin={{ top: 8, right: 16, left: 20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E0F2FE" horizontal={false} />
                  <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11, fill: '#475569' }} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={140}
                    tick={{ fontSize: 11, fill: '#475569' }}
                  />
                  <Tooltip />
                  <Bar dataKey="count" fill="#38BDF8" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Daily Trend */}
      <div className="p-6 bg-white border border-[#BAE6FD] rounded-xl">
        <h2 className="font-editorial text-lg font-semibold text-[#0F172A]">
          Daily Page Views (Recent 14 Active Days)
        </h2>
        <div className="mt-5">
          {analytics.viewsByDate.length === 0 ? (
            <div className="h-52 flex items-center justify-center text-sm text-[#64748B] border border-dashed border-[#BAE6FD] rounded-lg">
              Visit public routes to begin recording daily views.
            </div>
          ) : (
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics.viewsByDate} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E0F2FE" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#475569' }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#475569' }} />
                  <Tooltip />
                  <Bar dataKey="views" fill="#0F172A" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
