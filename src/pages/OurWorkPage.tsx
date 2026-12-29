import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FOCUS_AREAS } from '../constants/focusAreas';
import { useAppContext } from '../context/AppContext';
import { SdgInlineTags } from '../components/SdgInlineTags';
import { formatOrgLabel, usePageSeo } from '../components/SeoHead';

export function OurWorkPage() {
  const { settings } = useAppContext();
  usePageSeo(
    `Our Work & Focus Areas — ${formatOrgLabel(settings.orgName, settings.orgShortMark)}`,
    'Explore our six focus areas: Climate Action, Poverty Reduction, Youth Advocacy, Sustainable Development Research, Education, and Community Projects.'
  );

  return (
    <div className="py-16 sm:py-20 bg-[#F0F9FF]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-medium text-[#0369A1] mb-3">Our Work</p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#0F172A] leading-tight">
            Six pillars connecting research with local action.
          </h1>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            Our programs are organized around six reinforcing areas spanning environmental resilience, social equity, civic participation, and open-access learning.
          </p>
        </div>

        <div className="space-y-6">
          {FOCUS_AREAS.map((area) => (
            <section
              key={area.id}
              className="p-6 sm:p-8 bg-white border border-[#BAE6FD] rounded-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-5">
                <p className="font-mono tabular-nums text-xs text-[#0369A1] mb-2">{area.number}</p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F172A]">
                  {area.title}
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                  {area.shortDescription}
                </p>
                <div className="mt-5">
                  <SdgInlineTags sdgNumbers={area.sdgNumbers} max={4} />
                </div>
              </div>

              <div className="lg:col-span-5">
                <h3 className="text-xs font-semibold text-[#0F172A] mb-3">Key Objectives</h3>
                <ul className="space-y-3">
                  {area.objectives.map((obj, idx) => (
                    <li key={obj} className="flex gap-3 text-sm text-[#475569] leading-relaxed">
                      <span className="font-mono tabular-nums text-xs text-[#64748B] mt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-2 flex lg:justify-end lg:self-center">
                <Link
                  to={`/projects?focus=${encodeURIComponent(area.title)}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>View projects</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
