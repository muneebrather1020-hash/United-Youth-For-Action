import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, Compass, Globe2, Handshake, Users } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { MEDIA } from '../constants/media';
import { FOCUS_AREAS } from '../constants/focusAreas';
import { UN_SDGS } from '../constants/sdgs';
import { ResilientImage } from '../components/ResilientImage';
import { SdgInlineTags } from '../components/SdgInlineTags';
import { DetailModal } from '../components/DetailModal';
import { NewsletterForm } from '../components/NewsletterForm';
import { formatOrgLabel, usePageSeo } from '../components/SeoHead';
import type { NewsItem, ProjectItem, PublicationItem } from '../types';

export function HomePage() {
  const { settings, projects, publications, news } = useAppContext();
  const [activeFocusId, setActiveFocusId] = useState<string>(FOCUS_AREAS[0].id);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedPub, setSelectedPub] = useState<PublicationItem | null>(null);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  usePageSeo(
    `${formatOrgLabel(settings.orgName, settings.orgShortMark)} — Young Voices. Sustainable Futures.`,
    settings.heroSubheading
  );

  const activeFocus = FOCUS_AREAS.find((f) => f.id === activeFocusId) ?? FOCUS_AREAS[0];
  const featuredProjects = projects.slice(0, 3);
  const leadPublication = publications[0];
  const secondaryPublications = publications.slice(1, 5);
  const latestNews = news.slice(0, 3);

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative bg-[#0F172A] text-white overflow-hidden">
        <img
          src={MEDIA.hero}
          alt="Diverse young sustainability researchers standing on a misty green highland ridge overlooking renewable wind turbines"
          className="absolute inset-0 w-full h-full object-cover object-[70%_35%]"
          referrerPolicy="no-referrer"
        />
        <div
          className="absolute inset-0 bg-[#0F172A]/45 md:bg-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/90 via-[#0C4A6E]/72 to-[#0284C7]/28"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-[#0284C7]/15" aria-hidden="true" />

        <div className="relative max-w-[1360px] mx-auto px-5 sm:px-8 py-24 sm:py-32 lg:py-36">
          <div className="max-w-2xl">
            <h1 className="font-editorial text-[clamp(2.5rem,5.2vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-white">
              {settings.heroHeadline}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#E0F2FE] leading-relaxed max-w-xl">
              {settings.heroSubheading}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#about"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0284C7] rounded-lg hover:bg-[#0369A1] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Our Mission</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                to="/join"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white border border-white/60 bg-white/10 backdrop-blur-[2px] rounded-lg hover:bg-white hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Become a Member</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Overview Strip */}
      <section className="bg-white border-b border-[#BAE6FD]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <p className="font-mono tabular-nums text-2xl font-medium text-[#0369A1]">17</p>
            <p className="mt-0.5 text-xs sm:text-sm text-[#475569]">UN SDGs Covered</p>
          </div>
          <div>
            <p className="font-mono tabular-nums text-2xl font-medium text-[#0369A1]">6</p>
            <p className="mt-0.5 text-xs sm:text-sm text-[#475569]">Core Focus Areas</p>
          </div>
          <div>
            <p className="font-mono tabular-nums text-2xl font-medium text-[#0369A1]">{publications.length}</p>
            <p className="mt-0.5 text-xs sm:text-sm text-[#475569]">Research Library Entries (Sample)</p>
          </div>
          <div>
            <p className="font-mono tabular-nums text-2xl font-medium text-[#0369A1]">{projects.length}</p>
            <p className="mt-0.5 text-xs sm:text-sm text-[#475569]">Project Frameworks (Sample)</p>
          </div>
        </div>
      </section>

      {/* 2. About Us */}
      <section id="about" className="scroll-mt-16 py-20 sm:py-24 bg-[#F0F9FF]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium text-[#0369A1] mb-3">About Our Initiative</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F172A] leading-tight">
                Grounded in youth leadership, rigorous evidence, and practical action.
              </h2>
              <p className="mt-5 text-[15.5px] text-[#475569] leading-relaxed">
                {settings.missionStatement}
              </p>

              <div className="mt-8 pt-8 border-t border-[#BAE6FD] grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-semibold text-[#0F172A]">Our Vision</h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {settings.visionStatement}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#0F172A]">Our Approach</h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    We prioritize honest reporting, open-access research methods, inclusive regional participation, and collaboration with educators and civic institutions.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0F172A] transition-colors"
                >
                  <span>Read our full charter and objectives</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col">
              <ResilientImage
                src={MEDIA.about}
                alt="Young researchers collaborating around watershed maps and notebooks in a bright civic research studio"
                aspectClass="aspect-[4/3] lg:h-full"
                className="rounded-xl border border-[#BAE6FD]"
                fallbackTitle="Youth-Led Research & Dialogue"
              />
              <p className="mt-3 text-xs text-[#64748B] italic">
                Illustrative editorial photography representing interdisciplinary youth research collaboration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Focus Areas (6 Interactive Cards) */}
      <section className="py-20 sm:py-24 bg-white border-y border-[#BAE6FD]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium text-[#0369A1] mb-3">Our Focus Areas</p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F172A] leading-tight">
              Six interconnected pillars guiding our work across global goals.
            </h2>
            <p className="mt-3 text-[15px] text-[#475569] leading-relaxed">
              Select any pillar below to inspect its core objectives and aligned UN Sustainable Development Goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FOCUS_AREAS.map((area) => {
              const isSelected = area.id === activeFocus.id;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setActiveFocusId(area.id)}
                  aria-pressed={isSelected}
                  className={`text-left p-6 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#0369A1] text-white border-[#0369A1]'
                      : 'bg-[#F0F9FF] text-[#0F172A] border-[#BAE6FD] hover:border-[#0284C7]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono tabular-nums mb-4">
                      <span className={isSelected ? 'text-[#7DD3FC]' : 'text-[#0369A1]'}>{area.number}</span>
                      <span className={isSelected ? 'text-[#BAE6FD]' : 'text-[#64748B]'}>
                        {area.leadMetricNote}
                      </span>
                    </div>
                    <h3 className="font-editorial text-xl font-semibold leading-snug">{area.title}</h3>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        isSelected ? 'text-[#E0F2FE]' : 'text-[#475569]'
                      }`}
                    >
                      {area.shortDescription}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Focus Area Detail Strip */}
          <div className="mt-8 p-6 sm:p-8 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4">
                <p className="text-xs font-medium text-[#0369A1] mb-1">Selected Focus Pillar</p>
                <h3 className="font-editorial text-2xl font-semibold text-[#0F172A]">{activeFocus.title}</h3>
                <div className="mt-4">
                  <SdgInlineTags sdgNumbers={activeFocus.sdgNumbers} max={4} />
                </div>
                <div className="mt-6">
                  <Link
                    to={`/projects?focus=${encodeURIComponent(activeFocus.title)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0F172A] transition-colors"
                  >
                    <span>Explore related projects</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
                {activeFocus.objectives.map((obj, idx) => (
                  <div key={obj} className="pt-4 border-t border-[#7DD3FC]">
                    <p className="font-mono tabular-nums text-xs text-[#64748B] mb-2">0{idx + 1}</p>
                    <p className="text-sm text-[#0F172A] leading-relaxed">{obj}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. All 17 UN Sustainable Development Goals */}
      <section id="sdgs" className="scroll-mt-16 py-20 sm:py-24 bg-[#F0F9FF]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#0369A1] mb-3">2030 Agenda Framework</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F172A] leading-tight">
                All 17 UN Sustainable Development Goals
              </h2>
              <p className="mt-3 text-[15px] text-[#475569] leading-relaxed">
                Select any goal to explore its targets, youth action pathways, and aligned demonstration projects and publications.
              </p>
            </div>
            <Link
              to="/sdgs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View full SDG directory</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
            {UN_SDGS.map((goal) => (
              <Link
                key={goal.number}
                to={`/sdg/${goal.number}`}
                style={{ backgroundColor: goal.color, color: goal.textColor }}
                className="group p-4 rounded-xl min-h-[188px] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono tabular-nums text-3xl font-semibold leading-none tracking-tight">
                    {String(goal.number).padStart(2, '0')}
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-4">
                  <h3 className="text-[14px] font-semibold leading-snug">{goal.shortTitle}</h3>
                  <p className="mt-1.5 text-[11px] leading-[1.35]">
                    {goal.summary}
                  </p>
                </div>
              </Link>
            ))}

            {/* 18th balancing card completing the 6x3 grid cleanly */}
            <Link
              to="/sdgs"
              className="p-4 rounded-xl min-h-[152px] bg-gradient-to-br from-[#0F172A] to-[#0369A1] text-white flex flex-col justify-between hover:from-[#0369A1] hover:to-[#0284C7] transition-colors"
            >
              <Globe2 className="w-6 h-6 text-[#38BDF8]" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <h3 className="font-editorial text-base font-semibold leading-snug">
                  Global Goals Directory
                </h3>
                <p className="mt-1 text-xs text-[#E0F2FE]">Explore targets & youth pathways</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Featured Projects (Dynamic) */}
      <section className="py-20 sm:py-24 bg-white border-y border-[#BAE6FD]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#0369A1] mb-3">Our Projects · Demonstration Data</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F172A] leading-tight">
                Practical frameworks built for community resilience.
              </h2>
              <p className="mt-3 text-[15px] text-[#475569] leading-relaxed">
                Sample entries below demonstrate how projects are documented by status, location, and UN SDG alignment—not completed field achievements.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Browse all projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col bg-[#F0F9FF] border border-[#BAE6FD] rounded-xl overflow-hidden"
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
                  </div>
                  <h3 className="mt-2.5 font-editorial text-xl font-semibold text-[#0F172A] leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#475569] leading-relaxed line-clamp-3 flex-1">
                    {project.summary}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#BAE6FD] flex items-center justify-between gap-3">
                    <SdgInlineTags sdgNumbers={project.sdgNumbers} max={3} />
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-semibold text-[#0284C7] hover:text-[#0F172A] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Research & Publications (Editorial 3-Tier Salience) */}
      <section className="py-20 sm:py-24 bg-[#F0F9FF]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#0369A1] mb-3">Research & Publications · Sample Library</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F172A] leading-tight">
                Open-access briefings, studies, and youth perspectives.
              </h2>
            </div>
            <Link
              to="/research"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Search the research library</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {leadPublication && (
              <article className="lg:col-span-6 flex flex-col bg-white border border-[#BAE6FD] rounded-xl overflow-hidden">
                <ResilientImage
                  src={leadPublication.imageUrl || MEDIA.urbanGarden}
                  alt={leadPublication.title}
                  aspectClass="aspect-[16/10]"
                  fallbackTitle={leadPublication.title}
                />
                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#475569]">
                    <span>{leadPublication.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadPublication.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{leadPublication.readTimeMinutes} min read</span>
                    {leadPublication.isDemo && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#0369A1]">Demonstration</span>
                      </>
                    )}
                  </div>
                  <h3 className="mt-3 font-editorial text-2xl font-semibold text-[#0F172A] leading-snug">
                    {leadPublication.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#475569] leading-relaxed flex-1">
                    {leadPublication.abstract}
                  </p>
                  <div className="mt-6 pt-5 border-t border-[#BAE6FD] flex items-center justify-between gap-4">
                    <SdgInlineTags sdgNumbers={leadPublication.sdgNumbers} max={3} />
                    <button
                      type="button"
                      onClick={() => setSelectedPub(leadPublication)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0F172A] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <BookOpen className="w-4 h-4" aria-hidden="true" />
                      <span>Read brief</span>
                    </button>
                  </div>
                </div>
              </article>
            )}

            <div className="lg:col-span-6 divide-y divide-[#BAE6FD] border-y border-[#BAE6FD]">
              {secondaryPublications.map((pub) => (
                <article key={pub.id} className="py-5 first:pt-5 last:pb-5 flex flex-col justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#475569]">
                    <span>{pub.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{pub.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{pub.readTimeMinutes} min read</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedPub(pub)}
                    className="text-left group cursor-pointer"
                  >
                    <h3 className="font-editorial text-lg font-semibold text-[#0F172A] group-hover:text-[#0284C7] transition-colors leading-snug">
                      {pub.title}
                    </h3>
                  </button>
                  <p className="text-sm text-[#475569] line-clamp-2 leading-relaxed">{pub.abstract}</p>
                  <div className="pt-1">
                    <SdgInlineTags sdgNumbers={pub.sdgNumbers} max={3} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Get Involved Pathways */}
      <section className="py-20 sm:py-24 bg-gradient-to-br from-[#0F172A] via-[#0C4A6E] to-[#0369A1] text-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#38BDF8] mb-3">Get Involved</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-white leading-tight">
                Multiple pathways to contribute skills, research, and leadership.
              </h2>
            </div>
            <Link
              to="/get-involved"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#7DD3FC] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View all opportunities</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {[
              {
                icon: Users,
                title: 'Volunteering',
                desc: 'Support local awareness events, translations, and community facilitation.',
                to: '/join',
              },
              {
                icon: BookOpen,
                title: 'Research Collaboration',
                desc: 'Co-author literature reviews, policy memos, and open data templates.',
                to: '/join',
              },
              {
                icon: Compass,
                title: 'Youth Leadership',
                desc: 'Coordinate reading groups, working themes, or regional dialogue forums.',
                to: '/join',
              },
              {
                icon: Handshake,
                title: 'Project Partnerships',
                desc: 'Collaborate on pilot frameworks aligned with local community priorities.',
                to: '/contact',
              },
              {
                icon: Globe2,
                title: 'Institutional Collaboration',
                desc: 'Partner with universities, educators, and civic sustainability offices.',
                to: '/contact',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  to={item.to}
                  className="p-6 rounded-xl bg-white/8 border border-[#38BDF8]/25 hover:bg-white/14 hover:border-[#38BDF8]/50 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <Icon className="w-5 h-5 text-[#38BDF8] mb-4" strokeWidth={1.7} aria-hidden="true" />
                    <h3 className="font-editorial text-lg font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm text-[#E0F2FE] leading-relaxed">{item.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Latest News & Updates */}
      <section className="py-20 sm:py-24 bg-white border-b border-[#BAE6FD]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-medium text-[#0369A1] mb-3">Latest News & Updates · Sample Feed</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F172A] leading-tight">
                Announcements, events, and research notes.
              </h2>
            </div>
            <Link
              to="/news"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
            >
              <span>All updates</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {latestNews.map((item) => (
              <article
                key={item.id}
                className="p-6 rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#475569]">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.publishedDate}</span>
                  </div>
                  <h3 className="mt-3 font-editorial text-xl font-semibold text-[#0F172A] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">{item.excerpt}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedNews(item)}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0F172A] cursor-pointer self-start"
                >
                  <span>Read update</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Join Our Movement + Newsletter CTA */}
      <section className="py-20 sm:py-24 bg-[#E0F2FE]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#0369A1] mb-3">Join Our Movement</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F172A] leading-tight">
                Help build an informed, action-oriented youth network for 2030 and beyond.
              </h2>
              <p className="mt-4 text-[15px] text-[#475569] leading-relaxed max-w-2xl">
                Register as a member or volunteer to contribute research skills, support local awareness initiatives, or connect with peers working across the 17 UN Sustainable Development Goals.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  to="/join"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0284C7] rounded-lg hover:bg-[#0369A1] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open Membership Application</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0369A1] bg-white border border-[#BAE6FD] rounded-lg hover:border-[#0284C7] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Contact Our Team</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#BAE6FD] rounded-xl p-6 sm:p-8">
              <h3 className="font-editorial text-xl font-semibold text-[#0F172A]">
                Subscribe to updates
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed mb-5">
                Occasional briefings covering new sample templates, open youth calls, and SDG reading notes.
              </p>
              <NewsletterForm source="homepage-cta" />
            </div>
          </div>
        </div>
      </section>

      {/* Modals for Projects, Publications & News */}
      <DetailModal
        open={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title ?? ''}
        subtitle={
          selectedProject
            ? `${selectedProject.status} · ${selectedProject.location}${selectedProject.isDemo ? ' · Demonstration Data' : ''}`
            : ''
        }
      >
        {selectedProject && (
          <div className="space-y-5">
            <ResilientImage
              src={selectedProject.imageUrl}
              alt={selectedProject.title}
              aspectClass="aspect-[16/9]"
              className="rounded-lg border border-[#BAE6FD]"
              fallbackTitle={selectedProject.title}
            />
            <SdgInlineTags sdgNumbers={selectedProject.sdgNumbers} max={6} />
            <div className="space-y-3 text-[15px] text-[#334155] leading-relaxed whitespace-pre-line">
              {selectedProject.description}
            </div>
          </div>
        )}
      </DetailModal>

      <DetailModal
        open={Boolean(selectedPub)}
        onClose={() => setSelectedPub(null)}
        title={selectedPub?.title ?? ''}
        subtitle={
          selectedPub
            ? `${selectedPub.category} · ${selectedPub.publishedDate} · ${selectedPub.readTimeMinutes} min read${selectedPub.isDemo ? ' · Demonstration Entry' : ''}`
            : ''
        }
      >
        {selectedPub && (
          <div className="space-y-5">
            <p className="text-sm text-[#475569]">Authors: {selectedPub.authors}</p>
            <SdgInlineTags sdgNumbers={selectedPub.sdgNumbers} max={6} />
            <p className="text-[15px] text-[#0F172A] font-medium leading-relaxed border-y border-[#BAE6FD] py-4">
              {selectedPub.abstract}
            </p>
            <div className="space-y-3 text-[15px] text-[#334155] leading-relaxed whitespace-pre-line">
              {selectedPub.body}
            </div>
          </div>
        )}
      </DetailModal>

      <DetailModal
        open={Boolean(selectedNews)}
        onClose={() => setSelectedNews(null)}
        title={selectedNews?.title ?? ''}
        subtitle={
          selectedNews
            ? `${selectedNews.category} · ${selectedNews.publishedDate}${selectedNews.location ? ` · ${selectedNews.location}` : ''}${selectedNews.isDemo ? ' · Demonstration Post' : ''}`
            : ''
        }
      >
        {selectedNews && (
          <div className="space-y-4 text-[15px] text-[#334155] leading-relaxed whitespace-pre-line">
            {selectedNews.body}
          </div>
        )}
      </DetailModal>
    </div>
  );
}
