import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { recordPageView } from '../lib/repository';
import { NewsletterForm } from './NewsletterForm';
import { BrandMark } from './BrandMark';
import { formatOrgLabel } from './SeoHead';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/our-work', label: 'Our Work' },
  { to: '/sdgs', label: 'SDGs' },
  { to: '/research', label: 'Research' },
  { to: '/projects', label: 'Projects' },
  { to: '/get-involved', label: 'Get Involved' },
  { to: '/contact', label: 'Contact' },
];

export function Layout({ children }: { children: ReactNode }) {
  const { settings } = useAppContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (!location.pathname.startsWith('/admin')) {
      void recordPageView(location.pathname);
    }
  }, [location.pathname]);

  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#BAE6FD]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 xl:gap-6">
          {/* Zone 1: Single-line Organization Logo & Wordmark */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 group"
          >
            <BrandMark className="w-9 h-9 sm:w-10 sm:h-10" />
            <span className="font-editorial text-[15px] sm:text-[17px] font-semibold tracking-tight text-[#0F172A] group-hover:text-[#0369A1] transition-colors">
              {settings.orgName}
            </span>
          </Link>

          {/* Zone 2: Primary Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-6 text-[13.5px] font-medium text-[#475569]"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    isActive
                      ? 'text-[#0369A1] border-[#38BDF8]'
                      : 'border-transparent hover:text-[#0F172A] hover:border-[#BAE6FD]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              to="/join"
              className="hidden sm:inline-flex px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#0284C7] rounded-lg hover:bg-[#0369A1] transition-colors whitespace-nowrap shrink-0"
            >
              Join Us
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="xl:hidden p-2 rounded-lg text-[#0F172A] hover:bg-[#E0F2FE] transition-colors cursor-pointer shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Tablet/Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="xl:hidden border-t border-[#BAE6FD] bg-white px-5 py-4 space-y-3"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#E0F2FE] text-[#0369A1]'
                        : 'text-[#475569] hover:bg-[#F0F9FF] hover:text-[#0F172A]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
            <Link
              to="/join"
              className="sm:hidden block w-full text-center px-4 py-2.5 text-sm font-semibold text-white bg-[#0284C7] rounded-lg hover:bg-[#0369A1] transition-colors"
            >
              Join Us
            </Link>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {!isAdminRoute && (
        <footer className="bg-[#0F172A] text-[#E0F2FE] border-t-2 border-[#38BDF8]/50">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3">
                  <BrandMark className="w-12 h-12" inverted />
                  <div>
                    <p className="font-editorial text-lg font-semibold text-white leading-tight">
                      {settings.orgName}
                    </p>
                    {settings.orgShortMark && (
                      <p className="font-mono text-[11px] tracking-wider text-[#38BDF8]">
                        {settings.orgShortMark} · Young Voices. Sustainable Futures.
                      </p>
                    )}
                  </div>
                </div>
                <p className="mt-4 text-sm text-[#CBD5E1] leading-relaxed max-w-sm">
                  Connecting young changemakers, researchers, advocates, and volunteers to create meaningful social and environmental impact locally, nationally, and internationally.
                </p>
                {settings.headquartersNote && (
                  <p className="mt-3 text-xs text-[#94A3B8]">{settings.headquartersNote}</p>
                )}
              </div>

              <div className="lg:col-span-2">
                <h2 className="text-sm font-semibold text-white mb-3.5">Explore</h2>
                <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
                  <li>
                    <Link to="/about" className="hover:text-white transition-colors">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link to="/our-work" className="hover:text-white transition-colors">
                      Our Focus Areas
                    </Link>
                  </li>
                  <li>
                    <Link to="/sdgs" className="hover:text-white transition-colors">
                      All 17 UN SDGs
                    </Link>
                  </li>
                  <li>
                    <Link to="/projects" className="hover:text-white transition-colors">
                      Projects
                    </Link>
                  </li>
                  <li>
                    <Link to="/research" className="hover:text-white transition-colors">
                      Research Library
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-2">
                <h2 className="text-sm font-semibold text-white mb-3.5">Participate</h2>
                <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
                  <li>
                    <Link to="/join" className="hover:text-white transition-colors">
                      Become a Member
                    </Link>
                  </li>
                  <li>
                    <Link to="/get-involved" className="hover:text-white transition-colors">
                      Get Involved
                    </Link>
                  </li>
                  <li>
                    <Link to="/news" className="hover:text-white transition-colors">
                      News & Updates
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="hover:text-white transition-colors">
                      Contact Us
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-4">
                <h2 className="text-sm font-semibold text-white mb-2">Quarterly Dispatch</h2>
                <p className="text-sm text-[#CBD5E1] mb-4 leading-relaxed">
                  Receive research updates, open calls for youth contributors, and SDG learning resources.
                </p>
                <NewsletterForm source="footer" dark />
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#7DD3FC]">
                  {settings.socialLinkedIn && (
                    <a
                      href={settings.socialLinkedIn}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      LinkedIn
                    </a>
                  )}
                  {settings.socialX && (
                    <a
                      href={settings.socialX}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      X / Twitter
                    </a>
                  )}
                  {settings.socialInstagram && (
                    <a
                      href={settings.socialInstagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      Instagram
                    </a>
                  )}
                  {settings.socialYouTube && (
                    <a
                      href={settings.socialYouTube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      YouTube
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-12 pt-6 border-t border-[#38BDF8]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#94A3B8]">
              <p>
                © {new Date().getFullYear()} {formatOrgLabel(settings.orgName, settings.orgShortMark)}. All sample projects and publications shown prior to live publishing are demonstration data.
              </p>
              <Link
                to="/admin"
                className="text-[#7DD3FC] hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
              >
                Staff Portal
              </Link>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
