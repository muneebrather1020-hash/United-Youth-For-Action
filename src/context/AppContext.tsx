import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { auth, googleProvider, testConnection } from '../lib/firebase';
import {
  checkAdminDocument,
  fetchNews,
  fetchProjects,
  fetchPublications,
  fetchSiteSettings,
} from '../lib/repository';
import { ADMIN_BOOTSTRAP_EMAIL } from '../constants/validation';
import { DEFAULT_SITE_SETTINGS, DEMO_NEWS, DEMO_PROJECTS, DEMO_PUBLICATIONS } from '../data/demoSeed';
import type { NewsItem, ProjectItem, PublicationItem, SiteSettings } from '../types';

interface AppContextValue {
  settings: SiteSettings;
  projects: ProjectItem[];
  publications: PublicationItem[];
  news: NewsItem[];
  usingFallbackCatalog: boolean;
  catalogLoading: boolean;
  authReady: boolean;
  user: User | null;
  isAdmin: boolean;
  refreshCatalog: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [projects, setProjects] = useState<ProjectItem[]>(DEMO_PROJECTS);
  const [publications, setPublications] = useState<PublicationItem[]>(DEMO_PUBLICATIONS);
  const [news, setNews] = useState<NewsItem[]>(DEMO_NEWS);
  const [usingFallbackCatalog, setUsingFallbackCatalog] = useState(true);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const refreshCatalog = useCallback(async () => {
    setCatalogLoading(true);
    try {
      const [remoteSettings, remoteProjects, remotePubs, remoteNews] = await Promise.all([
        fetchSiteSettings(),
        fetchProjects(),
        fetchPublications(),
        fetchNews(),
      ]);

      if (remoteSettings) {
        const merged: SiteSettings = { ...DEFAULT_SITE_SETTINGS, ...remoteSettings };
        if (merged.orgName === 'Youth for Sustainable Futures') {
          merged.orgName = DEFAULT_SITE_SETTINGS.orgName;
        }
        if (merged.orgShortMark === 'YSF') {
          merged.orgShortMark = DEFAULT_SITE_SETTINGS.orgShortMark;
        }
        if (
          merged.headquartersNote ===
          'International Youth-Led Network (Demonstration Instance)'
        ) {
          merged.headquartersNote = DEFAULT_SITE_SETTINGS.headquartersNote;
        }
        setSettings(merged);
      }
      const hasAnyRemote = remoteProjects.length > 0 || remotePubs.length > 0 || remoteNews.length > 0;
      if (hasAnyRemote) {
        setProjects(remoteProjects);
        setPublications(remotePubs);
        setNews(remoteNews);
        setUsingFallbackCatalog(false);
      } else {
        setProjects(DEMO_PROJECTS);
        setPublications(DEMO_PUBLICATIONS);
        setNews(DEMO_NEWS);
        setUsingFallbackCatalog(true);
      }
    } catch {
      // Preserve demonstration catalog gracefully if database read fails offline
      setProjects(DEMO_PROJECTS);
      setPublications(DEMO_PUBLICATIONS);
      setNews(DEMO_NEWS);
      setUsingFallbackCatalog(true);
    } finally {
      setCatalogLoading(false);
    }
  }, []);

  useEffect(() => {
    void testConnection();
    void refreshCatalog();
  }, [refreshCatalog]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser && currentUser.emailVerified) {
        if (currentUser.email === ADMIN_BOOTSTRAP_EMAIL) {
          setIsAdmin(true);
        } else {
          const exists = await checkAdminDocument(currentUser.uid);
          setIsAdmin(exists);
        }
      } else {
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const signInWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
  }, []);

  return (
    <AppContext.Provider
      value={{
        settings,
        projects,
        publications,
        news,
        usingFallbackCatalog,
        catalogLoading,
        authReady,
        user,
        isAdmin,
        refreshCatalog,
        signInWithGoogle,
        signOutUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used inside AppProvider');
  return ctx;
}
