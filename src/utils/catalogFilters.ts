import type {
  ContactMessage,
  MembershipApplication,
  PageViewRecord,
  ProjectItem,
  PublicationCategory,
  PublicationItem,
} from '../types';

export interface ProjectFilters {
  search?: string;
  sdg?: number | 'all';
  status?: string;
  focusArea?: string;
}

export interface PublicationFilters {
  search?: string;
  category?: PublicationCategory | 'All';
  sdg?: number | 'all';
}

export function filterProjects(items: ProjectItem[], filters: ProjectFilters): ProjectItem[] {
  const q = (filters.search ?? '').trim().toLowerCase();
  return items.filter((item) => {
    if (filters.sdg && filters.sdg !== 'all' && !item.sdgNumbers.includes(filters.sdg)) {
      return false;
    }
    if (filters.status && filters.status !== 'All' && item.status !== filters.status) {
      return false;
    }
    if (filters.focusArea && filters.focusArea !== 'All' && item.focusArea !== filters.focusArea) {
      return false;
    }
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q) ||
      item.focusArea.toLowerCase().includes(q)
    );
  });
}

export function filterPublications(items: PublicationItem[], filters: PublicationFilters): PublicationItem[] {
  const q = (filters.search ?? '').trim().toLowerCase();
  return items.filter((item) => {
    if (filters.category && filters.category !== 'All' && item.category !== filters.category) {
      return false;
    }
    if (filters.sdg && filters.sdg !== 'all' && !item.sdgNumbers.includes(filters.sdg)) {
      return false;
    }
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.abstract.toLowerCase().includes(q) ||
      item.authors.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });
}

export function countByField<T extends string>(values: T[]): Array<{ name: T; count: number }> {
  const map = new Map<T, number>();
  for (const v of values) {
    map.set(v, (map.get(v) ?? 0) + 1);
  }
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

export function summarizeAnalytics(input: {
  projects: ProjectItem[];
  publications: PublicationItem[];
  applications: MembershipApplication[];
  messages: ContactMessage[];
  newsletterCount: number;
  pageViews: PageViewRecord[];
}) {
  const topPages = countByField(input.pageViews.map((v) => v.path)).slice(0, 6);
  const viewsByDateMap = new Map<string, number>();
  for (const view of input.pageViews) {
    viewsByDateMap.set(view.dateKey, (viewsByDateMap.get(view.dateKey) ?? 0) + 1);
  }
  const viewsByDate = Array.from(viewsByDateMap.entries())
    .map(([date, views]) => ({ date, views }))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-14);

  const applicationsByInterest = countByField(input.applications.map((a) => a.areaOfInterest));
  const applicationsByStatus = countByField(input.applications.map((a) => a.status));
  const unreadMessages = input.messages.filter((m) => m.status === 'new').length;
  const pendingApplications = input.applications.filter(
    (a) => a.status === 'submitted' || a.status === 'under_review'
  ).length;

  return {
    totals: {
      projects: input.projects.length,
      publications: input.publications.length,
      applications: input.applications.length,
      pendingApplications,
      unreadMessages,
      newsletterSubscribers: input.newsletterCount,
      pageViews: input.pageViews.length,
    },
    topPages,
    viewsByDate,
    applicationsByInterest,
    applicationsByStatus,
  };
}

export function parseSdgNumbersInput(raw: string): number[] {
  const nums = raw
    .split(/[,\s]+/)
    .map((part) => Number.parseInt(part.trim(), 10))
    .filter((n) => Number.isInteger(n) && n >= 1 && n <= 17);
  return Array.from(new Set(nums)).slice(0, 6);
}
