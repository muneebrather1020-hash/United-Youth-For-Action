import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, LogOut, ShieldAlert } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import {
  fetchContactMessages,
  fetchMembershipApplications,
  fetchNewsletterSubscriptions,
  fetchPageViews,
  seedDemoContent,
} from '../lib/repository';
import { formatReadableError } from '../lib/firebase';
import { formatOrgLabel, usePageSeo } from '../components/SeoHead';
import { BrandMark } from '../components/BrandMark';
import { AdminOverviewTab } from '../components/admin/AdminOverviewTab';
import { AdminProjectsTab } from '../components/admin/AdminProjectsTab';
import { AdminResearchTab } from '../components/admin/AdminResearchTab';
import { AdminNewsTab } from '../components/admin/AdminNewsTab';
import { AdminApplicationsTab } from '../components/admin/AdminApplicationsTab';
import { AdminSettingsTab } from '../components/admin/AdminSettingsTab';
import type {
  ContactMessage,
  MembershipApplication,
  NewsletterSubscription,
  PageViewRecord,
} from '../types';

type AdminTab = 'overview' | 'projects' | 'research' | 'news' | 'applications' | 'settings';

export function AdminPage() {
  const {
    settings,
    projects,
    publications,
    news,
    usingFallbackCatalog,
    authReady,
    user,
    isAdmin,
    refreshCatalog,
    signInWithGoogle,
    signOutUser,
  } = useAppContext();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [applications, setApplications] = useState<MembershipApplication[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [subscribers, setSubscribers] = useState<NewsletterSubscription[]>([]);
  const [pageViews, setPageViews] = useState<PageViewRecord[]>([]);
  const [loadingAdminData, setLoadingAdminData] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [error, setError] = useState('');

  const brandLabel = formatOrgLabel(settings.orgName, settings.orgShortMark);
  usePageSeo(`Admin Dashboard — ${brandLabel}`, `Restricted administrative dashboard for ${brandLabel}.`);

  const loadAdminRecords = useCallback(async () => {
    if (!authReady || !isAdmin) return;
    setLoadingAdminData(true);
    setError('');
    try {
      const [apps, msgs, subs, views] = await Promise.all([
        fetchMembershipApplications(),
        fetchContactMessages(),
        fetchNewsletterSubscriptions(),
        fetchPageViews(),
      ]);
      setApplications(apps);
      setMessages(msgs);
      setSubscribers(subs);
      setPageViews(views);
    } catch (err) {
      setError(formatReadableError(err));
    } finally {
      setLoadingAdminData(false);
    }
  }, [authReady, isAdmin]);

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadAdminRecords();
    }
  }, [authReady, isAdmin, loadAdminRecords]);

  const handleFullRefresh = async () => {
    await Promise.all([refreshCatalog(), loadAdminRecords()]);
  };

  const handleSeedDemo = async () => {
    setSeeding(true);
    setError('');
    try {
      await seedDemoContent();
      await handleFullRefresh();
    } catch (err) {
      setError(formatReadableError(err));
    } finally {
      setSeeding(false);
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#F0F9FF] px-6">
        <p className="text-sm text-[#475569]">Checking authentication status...</p>
      </div>
    );
  }

  // Gate 1: Unauthenticated visitors see ONLY the clean sign-in prompt
  if (!user) {
    return (
      <div className="min-h-[72vh] flex items-center justify-center bg-[#F0F9FF] px-5 py-16">
        <div className="max-w-md w-full bg-white border border-[#BAE6FD] rounded-xl p-8 text-center">
          <div className="flex flex-col items-center justify-center gap-2 mb-5">
            <BrandMark className="w-16 h-16" alt={brandLabel} />
            <span className="font-editorial text-lg font-semibold text-[#0F172A]">
              {brandLabel}
            </span>
          </div>
          <Lock className="w-6 h-6 text-[#0284C7] mx-auto mb-3" strokeWidth={1.6} aria-hidden="true" />
          <h1 className="font-editorial text-2xl font-semibold text-[#0F172A]">
            Authorized Staff Portal
          </h1>
          <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
            Access to research publishing, project management, applications, and site settings for {brandLabel} is restricted to verified administrators.
          </p>
          <button
            type="button"
            onClick={async () => {
              setError('');
              try {
                await signInWithGoogle();
              } catch (err) {
                setError(formatReadableError(err));
              }
            }}
            className="mt-6 w-full px-5 py-3 text-sm font-semibold text-white bg-[#0284C7] rounded-lg hover:bg-[#0369A1] transition-colors cursor-pointer"
          >
            Sign in with Google
          </button>
          {error && (
            <p className="mt-4 text-xs text-red-700" role="alert">
              {error}
            </p>
          )}
          <Link to="/" className="mt-5 inline-block text-xs text-[#64748B] hover:text-[#0F172A]">
            Return to public website
          </Link>
        </div>
      </div>
    );
  }

  // Gate 2: Signed-in non-admin accounts are denied access cleanly
  if (!isAdmin) {
    return (
      <div className="min-h-[72vh] flex items-center justify-center bg-[#F0F9FF] px-5 py-16">
        <div className="max-w-md w-full bg-white border border-[#BAE6FD] rounded-xl p-8 text-center">
          <ShieldAlert className="w-8 h-8 text-amber-700 mx-auto mb-4" strokeWidth={1.6} aria-hidden="true" />
          <h1 className="font-editorial text-2xl font-semibold text-[#0F172A]">
            Access Restricted
          </h1>
          <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
            Signed in as <span className="font-medium text-[#0F172A]">{user.email}</span>, which does not have administrator permissions for {brandLabel}.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="w-full px-5 py-2.5 text-sm font-semibold text-white bg-[#0284C7] rounded-lg hover:bg-[#0369A1] cursor-pointer"
            >
              Sign out
            </button>
            <Link to="/" className="text-xs text-[#64748B] hover:text-[#0F172A] py-1">
              Return to public website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const tabs: Array<{ id: AdminTab; label: string }> = [
    { id: 'overview', label: 'Analytics & Overview' },
    { id: 'projects', label: 'Projects' },
    { id: 'research', label: 'Research' },
    { id: 'news', label: 'News & Updates' },
    { id: 'applications', label: 'Applications & Inbox' },
    { id: 'settings', label: 'Site Content' },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F0F9FF] py-10 sm:py-12">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#BAE6FD]">
          <div className="flex items-center gap-3.5">
            <BrandMark className="w-12 h-12" alt={brandLabel} />
            <div>
              <p className="text-xs font-medium text-[#0369A1]">Administrator Console</p>
              <h1 className="font-editorial text-3xl font-semibold text-[#0F172A] mt-0.5">
                {brandLabel}
              </h1>
              <p className="text-xs text-[#64748B] mt-1">Signed in as {user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="px-4 py-2 text-xs font-semibold text-[#0284C7] bg-white border border-[#BAE6FD] rounded-lg hover:border-[#0284C7]"
            >
              View Public Site
            </Link>
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#475569] bg-white border border-[#BAE6FD] rounded-lg hover:text-[#0F172A] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign out</span>
            </button>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Admin dashboard sections"
          className="flex flex-wrap items-center gap-1.5"
        >
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === item.id
                  ? 'bg-[#0284C7] text-white'
                  : 'bg-white border border-[#BAE6FD] text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {error && (
          <p className="p-3 text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg" role="alert">
            {error}
          </p>
        )}

        {loadingAdminData && (
          <p className="text-xs text-[#64748B]">Refreshing administrative records...</p>
        )}

        {tab === 'overview' && (
          <AdminOverviewTab
            projects={projects}
            publications={publications}
            applications={applications}
            messages={messages}
            newsletterCount={subscribers.length}
            pageViews={pageViews}
            usingFallbackCatalog={usingFallbackCatalog}
            onSeedDemo={handleSeedDemo}
            seeding={seeding}
          />
        )}
        {tab === 'projects' && (
          <AdminProjectsTab projects={projects} onRefresh={handleFullRefresh} />
        )}
        {tab === 'research' && (
          <AdminResearchTab publications={publications} onRefresh={handleFullRefresh} />
        )}
        {tab === 'news' && <AdminNewsTab news={news} onRefresh={handleFullRefresh} />}
        {tab === 'applications' && (
          <AdminApplicationsTab
            applications={applications}
            messages={messages}
            subscribers={subscribers}
            onRefresh={handleFullRefresh}
          />
        )}
        {tab === 'settings' && (
          <AdminSettingsTab settings={settings} onRefresh={handleFullRefresh} />
        )}
      </div>
    </div>
  );
}
