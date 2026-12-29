import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError } from './firebase';
import { LIMITS, sanitizeDateKey } from '../constants/validation';
import { DEFAULT_SITE_SETTINGS, DEMO_NEWS, DEMO_PROJECTS, DEMO_PUBLICATIONS } from '../data/demoSeed';
import {
  OperationType,
  type AgeRange,
  type ContactMessage,
  type ContactStatus,
  type FocusAreaName,
  type InquiryTopic,
  type MembershipApplication,
  type MembershipStatus,
  type NewsCategory,
  type NewsItem,
  type PageViewRecord,
  type ProjectItem,
  type ProjectStatus,
  type PublicationCategory,
  type PublicationItem,
  type SiteSettings,
} from '../types';

function clamp(str: string, max: number): string {
  return str.trim().slice(0, max);
}

// ── Public Reads ─────────────────────────────────────────────────────────────

export async function fetchSiteSettings(): Promise<SiteSettings | null> {
  const path = 'siteSettings/main';
  try {
    const snap = await getDoc(doc(db, 'siteSettings', 'main'));
    if (!snap.exists()) return null;
    return snap.data() as SiteSettings;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchProjects(): Promise<ProjectItem[]> {
  const path = 'projects';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ProjectItem, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchPublications(): Promise<PublicationItem[]> {
  const path = 'publications';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<PublicationItem, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchNews(): Promise<NewsItem[]> {
  const path = 'news';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<NewsItem, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// ── Public Form Submissions (Strict Schema Sync) ─────────────────────────────

export async function submitMembershipApplication(input: {
  fullName: string;
  email: string;
  country: string;
  ageRange: AgeRange;
  areaOfInterest: FocusAreaName;
  skills: string;
  motivation: string;
}): Promise<string> {
  const path = 'membershipApplications';
  try {
    const ref = await addDoc(collection(db, path), {
      fullName: clamp(input.fullName, LIMITS.fullNameMax),
      email: clamp(input.email, LIMITS.emailMax).toLowerCase(),
      country: clamp(input.country, LIMITS.countryMax),
      ageRange: input.ageRange,
      areaOfInterest: input.areaOfInterest,
      skills: clamp(input.skills, LIMITS.skillsMax),
      motivation: clamp(input.motivation, LIMITS.motivationMax),
      status: 'submitted' as MembershipStatus,
      createdAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function submitContactMessage(input: {
  fullName: string;
  email: string;
  organization?: string;
  topic: InquiryTopic;
  message: string;
}): Promise<string> {
  const path = 'contactMessages';
  try {
    const payload: Record<string, unknown> = {
      fullName: clamp(input.fullName, LIMITS.fullNameMax),
      email: clamp(input.email, LIMITS.emailMax).toLowerCase(),
      topic: input.topic,
      message: clamp(input.message, LIMITS.messageMax),
      status: 'new' as ContactStatus,
      createdAt: serverTimestamp(),
    };
    const org = (input.organization ?? '').trim();
    if (org) {
      payload.organization = clamp(org, LIMITS.organizationMax);
    }
    const ref = await addDoc(collection(db, path), payload);
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function submitNewsletterSubscription(email: string, source: string): Promise<string> {
  const path = 'newsletterSubscriptions';
  try {
    const ref = await addDoc(collection(db, path), {
      email: clamp(email, LIMITS.emailMax).toLowerCase(),
      source: clamp(source || 'website', 80),
      createdAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function recordPageView(routePath: string): Promise<void> {
  const safePath = clamp(routePath || '/', 160);
  const storageKey = `uyfa_pv_${safePath}_${sanitizeDateKey()}`;
  try {
    if (typeof window !== 'undefined' && window.sessionStorage.getItem(storageKey)) {
      return;
    }
    await addDoc(collection(db, 'pageViews'), {
      path: safePath,
      dateKey: sanitizeDateKey(),
      createdAt: serverTimestamp(),
    });
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(storageKey, '1');
    }
  } catch {
    // Non-blocking analytics logging
  }
}

// ── Admin Verification & Reads ───────────────────────────────────────────────

export async function checkAdminDocument(uid: string): Promise<boolean> {
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function fetchMembershipApplications(): Promise<MembershipApplication[]> {
  const path = 'membershipApplications';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<MembershipApplication, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchContactMessages(): Promise<ContactMessage[]> {
  const path = 'contactMessages';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ContactMessage, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchNewsletterSubscriptions(): Promise<
  Array<{ id: string; email: string; source: string; createdAt?: unknown }>
> {
  const path = 'newsletterSubscriptions';
  try {
    const snap = await getDocs(query(collection(db, path), limit(200)));
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as { email: string; source: string; createdAt?: unknown }),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchPageViews(): Promise<PageViewRecord[]> {
  const path = 'pageViews';
  try {
    const snap = await getDocs(query(collection(db, path), limit(500)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<PageViewRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// ── Admin Writes ─────────────────────────────────────────────────────────────

export async function saveSiteSettings(settings: SiteSettings): Promise<void> {
  const path = 'siteSettings/main';
  try {
    const docRef = doc(db, 'siteSettings', 'main');
    const existing = await getDoc(docRef);
    const payload: Record<string, unknown> = {
      orgName: clamp(settings.orgName, LIMITS.orgNameMax),
      orgShortMark: clamp(settings.orgShortMark, LIMITS.orgShortMarkMax),
      heroHeadline: clamp(settings.heroHeadline, LIMITS.heroHeadlineMax),
      heroSubheading: clamp(settings.heroSubheading, LIMITS.heroSubheadingMax),
      missionStatement: clamp(settings.missionStatement, LIMITS.missionMax),
      visionStatement: clamp(settings.visionStatement, LIMITS.visionMax),
      contactEmail: clamp(settings.contactEmail, LIMITS.emailMax),
      headquartersNote: clamp(settings.headquartersNote ?? '', 200),
      socialLinkedIn: clamp(settings.socialLinkedIn ?? '', 240),
      socialX: clamp(settings.socialX ?? '', 240),
      socialInstagram: clamp(settings.socialInstagram ?? '', 240),
      socialYouTube: clamp(settings.socialYouTube ?? '', 240),
      demoNoticeText: clamp(settings.demoNoticeText ?? '', 400),
      updatedAt: serverTimestamp(),
    };
    if (existing.exists()) {
      await updateDoc(docRef, payload);
    } else {
      await setDoc(docRef, payload);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function createOrUpdateProject(
  projectId: string | null,
  input: {
    title: string;
    summary: string;
    description: string;
    sdgNumbers: number[];
    location: string;
    status: ProjectStatus;
    focusArea: string;
    imageUrl?: string;
    isDemo: boolean;
  }
): Promise<string> {
  const path = projectId ? `projects/${projectId}` : 'projects';
  try {
    const base: Record<string, unknown> = {
      title: clamp(input.title, LIMITS.projectTitleMax),
      summary: clamp(input.summary, LIMITS.projectSummaryMax),
      description: clamp(input.description, LIMITS.projectDescriptionMax),
      sdgNumbers: input.sdgNumbers.slice(0, LIMITS.sdgListMax),
      location: clamp(input.location, LIMITS.locationMax),
      status: input.status,
      focusArea: clamp(input.focusArea, 100),
      isDemo: Boolean(input.isDemo),
      updatedAt: serverTimestamp(),
    };
    if (input.imageUrl && input.imageUrl.trim()) {
      base.imageUrl = clamp(input.imageUrl, LIMITS.imageUrlMax);
    }
    if (projectId) {
      await updateDoc(doc(db, 'projects', projectId), base);
      return projectId;
    }
    const ref = await addDoc(collection(db, 'projects'), {
      ...base,
      createdAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, projectId ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteProject(projectId: string): Promise<void> {
  const path = `projects/${projectId}`;
  try {
    await deleteDoc(doc(db, 'projects', projectId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function createOrUpdatePublication(
  pubId: string | null,
  input: {
    title: string;
    category: PublicationCategory;
    authors: string;
    abstract: string;
    body: string;
    sdgNumbers: number[];
    publishedDate: string;
    readTimeMinutes: number;
    imageUrl?: string;
    isDemo: boolean;
  }
): Promise<string> {
  const path = pubId ? `publications/${pubId}` : 'publications';
  try {
    const base: Record<string, unknown> = {
      title: clamp(input.title, LIMITS.publicationTitleMax),
      category: input.category,
      authors: clamp(input.authors, LIMITS.authorsMax),
      abstract: clamp(input.abstract, LIMITS.abstractMax),
      body: clamp(input.body, LIMITS.publicationBodyMax),
      sdgNumbers: input.sdgNumbers.slice(0, LIMITS.sdgListMax),
      publishedDate: clamp(input.publishedDate, 40),
      readTimeMinutes: Math.max(LIMITS.readTimeMin, Math.min(LIMITS.readTimeMax, Number(input.readTimeMinutes) || 5)),
      isDemo: Boolean(input.isDemo),
      updatedAt: serverTimestamp(),
    };
    if (input.imageUrl && input.imageUrl.trim()) {
      base.imageUrl = clamp(input.imageUrl, LIMITS.imageUrlMax);
    }
    if (pubId) {
      await updateDoc(doc(db, 'publications', pubId), base);
      return pubId;
    }
    const ref = await addDoc(collection(db, 'publications'), {
      ...base,
      createdAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, pubId ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deletePublication(pubId: string): Promise<void> {
  const path = `publications/${pubId}`;
  try {
    await deleteDoc(doc(db, 'publications', pubId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function createOrUpdateNews(
  newsId: string | null,
  input: {
    title: string;
    category: NewsCategory;
    excerpt: string;
    body: string;
    publishedDate: string;
    location?: string;
    isDemo: boolean;
  }
): Promise<string> {
  const path = newsId ? `news/${newsId}` : 'news';
  try {
    const base: Record<string, unknown> = {
      title: clamp(input.title, LIMITS.newsTitleMax),
      category: input.category,
      excerpt: clamp(input.excerpt, LIMITS.newsExcerptMax),
      body: clamp(input.body, LIMITS.newsBodyMax),
      publishedDate: clamp(input.publishedDate, 40),
      isDemo: Boolean(input.isDemo),
      updatedAt: serverTimestamp(),
    };
    if (input.location && input.location.trim()) {
      base.location = clamp(input.location, LIMITS.locationMax);
    }
    if (newsId) {
      await updateDoc(doc(db, 'news', newsId), base);
      return newsId;
    }
    const ref = await addDoc(collection(db, 'news'), {
      ...base,
      createdAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, newsId ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteNews(newsId: string): Promise<void> {
  const path = `news/${newsId}`;
  try {
    await deleteDoc(doc(db, 'news', newsId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function updateMembershipStatus(
  applicationId: string,
  status: MembershipStatus,
  reviewerNotes: string
): Promise<void> {
  const path = `membershipApplications/${applicationId}`;
  try {
    await updateDoc(doc(db, 'membershipApplications', applicationId), {
      status,
      reviewerNotes: clamp(reviewerNotes, LIMITS.reviewerNotesMax),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteMembershipApplication(applicationId: string): Promise<void> {
  const path = `membershipApplications/${applicationId}`;
  try {
    await deleteDoc(doc(db, 'membershipApplications', applicationId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function updateContactStatus(messageId: string, status: ContactStatus): Promise<void> {
  const path = `contactMessages/${messageId}`;
  try {
    await updateDoc(doc(db, 'contactMessages', messageId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteContactMessage(messageId: string): Promise<void> {
  const path = `contactMessages/${messageId}`;
  try {
    await deleteDoc(doc(db, 'contactMessages', messageId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function seedDemoContent(): Promise<void> {
  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'siteSettings', 'main'), {
      ...DEFAULT_SITE_SETTINGS,
      updatedAt: serverTimestamp(),
    });

    for (const p of DEMO_PROJECTS) {
      const { id, ...rest } = p;
      batch.set(doc(db, 'projects', id), {
        ...rest,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    for (const pub of DEMO_PUBLICATIONS) {
      const { id, ...rest } = pub;
      batch.set(doc(db, 'publications', id), {
        ...rest,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    for (const item of DEMO_NEWS) {
      const { id, ...rest } = item;
      batch.set(doc(db, 'news', id), {
        ...rest,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch-seed');
  }
}
