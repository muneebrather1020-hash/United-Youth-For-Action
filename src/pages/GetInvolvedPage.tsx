import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Compass, Globe2, Handshake, Users } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { formatOrgLabel, usePageSeo } from '../components/SeoHead';

const PATHWAYS = [
  {
    icon: Users,
    title: 'Volunteering',
    audience: 'Students, graduates, and community members',
    description:
      'Contribute time to awareness campaigns, translation efforts, event facilitation, and community listening sessions aligned with your local priorities.',
    actionLabel: 'Apply as a volunteer',
    to: '/join',
  },
  {
    icon: BookOpen,
    title: 'Research Collaboration',
    audience: 'Emerging scholars, analysts, and peer reviewers',
    description:
      'Co-author literature syntheses, policy briefs, methodology guides, and open-access briefs across climate resilience, poverty reduction, and civic equity.',
    actionLabel: 'Join the research track',
    to: '/join',
  },
  {
    icon: Compass,
    title: 'Youth Leadership',
    audience: 'Organizers, coordinators, and campus representatives',
    description:
      'Lead thematic reading groups, facilitate peer workshops, or help shape ethical, transparent governance norms across youth working chapters.',
    actionLabel: 'Express leadership interest',
    to: '/join',
  },
  {
    icon: Handshake,
    title: 'Project Partnerships',
    audience: 'Local nonprofits, cooperatives, and civic groups',
    description:
      'Collaborate on modest, measurable community pilot frameworks built around shared accountability, resident input, and honest reporting.',
    actionLabel: 'Discuss a project',
    to: '/contact?topic=Project+Partnership',
  },
  {
    icon: Globe2,
    title: 'Institutional Collaboration',
    audience: 'Universities, educators, and sustainability offices',
    description:
      'Partner to support student research seminars, guest dialogues, open-access publication mentorship, and structured SDG curriculum exchange.',
    actionLabel: 'Contact our team',
    to: '/contact?topic=Institutional+Collaboration',
  },
];

export function GetInvolvedPage() {
  const { settings } = useAppContext();
  usePageSeo(
    `Get Involved — ${formatOrgLabel(settings.orgName, settings.orgShortMark)}`,
    'Opportunities for volunteering, research collaboration, youth leadership, project partnerships, and institutional collaboration.'
  );

  return (
    <div className="py-16 sm:py-20 bg-[#F0F9FF]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-medium text-[#0369A1] mb-3">Get Involved</p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#0F172A] leading-tight">
            Work with us across research, advocacy, and community action.
          </h1>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            Whether you are an individual student or representing an educational institution, there are practical, transparent ways to participate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PATHWAYS.map((pathway) => {
            const Icon = pathway.icon;
            return (
              <div
                key={pathway.title}
                className="p-7 bg-white border border-[#BAE6FD] rounded-xl flex flex-col justify-between"
              >
                <div>
                  <Icon className="w-6 h-6 text-[#0284C7] mb-4" strokeWidth={1.6} aria-hidden="true" />
                  <p className="text-xs text-[#64748B] mb-1.5">{pathway.audience}</p>
                  <h2 className="font-editorial text-2xl font-semibold text-[#0F172A]">
                    {pathway.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                    {pathway.description}
                  </p>
                </div>
                <Link
                  to={pathway.to}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0F172A] transition-colors self-start"
                >
                  <span>{pathway.actionLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
