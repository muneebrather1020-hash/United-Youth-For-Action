import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { MEDIA } from '../constants/media';
import { ResilientImage } from '../components/ResilientImage';
import { formatOrgLabel, usePageSeo } from '../components/SeoHead';

export function AboutPage() {
  const { settings } = useAppContext();
  const brandLabel = formatOrgLabel(settings.orgName, settings.orgShortMark);
  usePageSeo(`About Us — ${brandLabel}`, settings.missionStatement);

  return (
    <div>
      <section className="bg-white border-b border-[#BAE6FD] py-16 sm:py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium text-[#0369A1] mb-3">About Us</p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#0F172A] leading-tight">
              {brandLabel}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#475569] leading-relaxed">
              {settings.missionStatement}
            </p>
            <p className="mt-3 text-sm sm:text-[15px] text-[#475569] leading-relaxed">
              {settings.orgShortMark || settings.orgName} connects young changemakers, researchers, advocates, and volunteers to create meaningful social and environmental impact—welcoming local, national, and international youth participation.
            </p>
          </div>
          <div className="lg:col-span-6">
            <ResilientImage
              src={MEDIA.about}
              alt="Young adults collaborating on sustainable development research maps"
              aspectClass="aspect-[4/3] lg:h-full"
              className="rounded-xl border border-[#BAE6FD]"
              fallbackTitle={settings.orgName}
            />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#F0F9FF]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="p-8 bg-white border border-[#BAE6FD] rounded-xl">
            <h2 className="font-editorial text-2xl font-semibold text-[#0F172A]">Our Vision</h2>
            <p className="mt-3 text-[15px] text-[#475569] leading-relaxed">
              {settings.visionStatement}
            </p>
          </div>
          <div className="p-8 bg-white border border-[#BAE6FD] rounded-xl">
            <h2 className="font-editorial text-2xl font-semibold text-[#0F172A]">Our Mission</h2>
            <p className="mt-3 text-[15px] text-[#475569] leading-relaxed">
              {settings.missionStatement}
            </p>
          </div>
        </div>

        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 mt-14">
          <h2 className="font-editorial text-3xl font-semibold text-[#0F172A] mb-8">
            Core Objectives
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                title: 'Youth Leadership & Participation',
                body: 'Create structured, inclusive spaces where young people contribute directly to research design, project planning, and public dialogue.',
              },
              {
                num: '02',
                title: 'Climate & Social Equity',
                body: 'Address environmental degradation alongside poverty reduction and social inequality, recognizing these challenges are inseparable.',
              },
              {
                num: '03',
                title: 'Credible Sustainability Research',
                body: 'Encourage transparent methods, accurate citations, open-access synthesis, and honest reporting of both progress and limitations.',
              },
              {
                num: '04',
                title: 'Community-Driven Solutions',
                body: 'Design locally rooted pilot frameworks co-created with residents rather than imposing one-size-fits-all initiatives.',
              },
              {
                num: '05',
                title: 'Education & Public Literacy',
                body: 'Translate technical climate and development reports into clear, accessible learning guides for schools, campuses, and communities.',
              },
              {
                num: '06',
                title: 'Cross-Sector Collaboration',
                body: 'Build ethical partnerships connecting young changemakers with researchers, educators, nonprofits, and public institutions.',
              },
            ].map((item) => (
              <div key={item.num} className="pt-5 border-t border-[#7DD3FC]">
                <p className="font-mono tabular-nums text-xs text-[#0369A1] mb-2">{item.num}</p>
                <h3 className="font-editorial text-lg font-semibold text-[#0F172A]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 p-6 sm:p-8 bg-[#E0F2FE] border border-[#BAE6FD] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
                Transparency & Demonstration Data Notice
              </h2>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                {settings.demoNoticeText ||
                  'All sample projects, research publications, and news updates displayed before live publishing are demonstration content. We never invent partnerships, members, or empirical achievements.'}
              </p>
            </div>
            <Link
              to="/join"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0284C7] rounded-lg hover:bg-[#0369A1] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Become a Member</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
