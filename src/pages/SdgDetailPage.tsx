import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getSdgByNumber, UN_SDGS } from '../constants/sdgs';
import { useAppContext } from '../context/AppContext';
import { SdgInlineTags } from '../components/SdgInlineTags';
import { formatOrgLabel, usePageSeo } from '../components/SeoHead';

export function SdgDetailPage() {
  const { goalNumber } = useParams();
  const num = Number.parseInt(goalNumber ?? '', 10);
  const goal = getSdgByNumber(num);
  const { settings, projects, publications } = useAppContext();

  const brandLabel = formatOrgLabel(settings.orgName, settings.orgShortMark);
  usePageSeo(
    goal ? `SDG ${goal.number}: ${goal.title} — ${brandLabel}` : `SDG Not Found — ${brandLabel}`,
    goal ? goal.summary : 'Explore all 17 UN Sustainable Development Goals.'
  );

  if (!goal) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-24 text-center">
        <h1 className="font-editorial text-3xl font-semibold text-[#0F172A]">Goal not found</h1>
        <p className="mt-3 text-sm text-[#475569]">Please choose one of the 17 UN Sustainable Development Goals.</p>
        <Link
          to="/sdgs"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0284C7] rounded-lg hover:bg-[#0369A1]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all 17 SDGs</span>
        </Link>
      </div>
    );
  }

  const alignedProjects = projects.filter((p) => p.sdgNumbers.includes(goal.number));
  const alignedPublications = publications.filter((p) => p.sdgNumbers.includes(goal.number));
  const prevGoal = goal.number > 1 ? UN_SDGS[goal.number - 2] : undefined;
  const nextGoal = goal.number < 17 ? UN_SDGS[goal.number] : undefined;

  return (
    <div>
      {/* Official SDG Color Header */}
      <section style={{ backgroundColor: goal.color, color: goal.textColor }} className="py-16 sm:py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <Link
            to="/sdgs"
            className="inline-flex items-center gap-1.5 text-sm font-medium opacity-90 hover:opacity-100 mb-8"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All 17 Sustainable Development Goals</span>
          </Link>
          <div className="flex flex-col md:flex-row md:items-end gap-6">
            <span className="font-mono tabular-nums text-6xl sm:text-7xl font-semibold leading-none">
              {String(goal.number).padStart(2, '0')}
            </span>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest opacity-85 mb-2">
                UN Sustainable Development Goal {goal.number}
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl font-semibold leading-tight">
                {goal.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg opacity-95 leading-relaxed">{goal.summary}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#F0F9FF]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-10">
            <div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F172A]">
                Overview
              </h2>
              <p className="mt-4 text-[15.5px] text-[#334155] leading-relaxed">
                {goal.fullDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-[#BAE6FD]">
              <div>
                <h2 className="font-editorial text-xl font-semibold text-[#0F172A] mb-4">
                  Priority Focus Targets
                </h2>
                <ul className="space-y-3">
                  {goal.keyTargets.map((target, idx) => (
                    <li key={target} className="flex gap-3 text-sm text-[#475569] leading-relaxed">
                      <span className="font-mono tabular-nums text-xs text-[#0369A1] mt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{target}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-editorial text-xl font-semibold text-[#0F172A] mb-4">
                  Youth Action Pathways
                </h2>
                <ul className="space-y-3">
                  {goal.youthActions.map((action, idx) => (
                    <li key={action} className="flex gap-3 text-sm text-[#475569] leading-relaxed">
                      <span className="font-mono tabular-nums text-xs text-[#0369A1] mt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Aligned Demonstration Projects */}
            <div className="pt-8 border-t border-[#BAE6FD]">
              <h2 className="font-editorial text-2xl font-semibold text-[#0F172A] mb-5">
                Aligned Projects ({alignedProjects.length})
              </h2>
              {alignedProjects.length === 0 ? (
                <p className="text-sm text-[#475569] bg-white border border-[#BAE6FD] rounded-xl p-6">
                  No projects currently tagged to Goal {goal.number}. Explore all{' '}
                  <Link to="/projects" className="text-[#0284C7] font-semibold underline">
                    project frameworks
                  </Link>{' '}
                  or propose one through our membership form.
                </p>
              ) : (
                <div className="space-y-4">
                  {alignedProjects.map((project) => (
                    <article key={project.id} className="p-6 bg-white border border-[#BAE6FD] rounded-xl">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#475569]">
                        <span>{project.status}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.location}</span>
                        {project.isDemo && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#0369A1]">Demonstration Data</span>
                          </>
                        )}
                      </div>
                      <h3 className="mt-2 font-editorial text-xl font-semibold text-[#0F172A]">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#475569] leading-relaxed">{project.summary}</p>
                      <div className="mt-4 flex items-center justify-between gap-4">
                        <SdgInlineTags sdgNumbers={project.sdgNumbers} max={5} />
                        <Link
                          to={`/projects?sdg=${goal.number}`}
                          className="text-xs font-semibold text-[#0284C7] hover:underline whitespace-nowrap shrink-0"
                        >
                          View in Projects
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            {/* Aligned Research */}
            <div className="pt-8 border-t border-[#BAE6FD]">
              <h2 className="font-editorial text-2xl font-semibold text-[#0F172A] mb-5">
                Aligned Research & Publications ({alignedPublications.length})
              </h2>
              {alignedPublications.length === 0 ? (
                <p className="text-sm text-[#475569] bg-white border border-[#BAE6FD] rounded-xl p-6">
                  No sample publications currently tagged to Goal {goal.number}. Visit the{' '}
                  <Link to="/research" className="text-[#0284C7] font-semibold underline">
                    Research Library
                  </Link>{' '}
                  to browse all topics.
                </p>
              ) : (
                <div className="divide-y divide-[#BAE6FD] bg-white border border-[#BAE6FD] rounded-xl px-6">
                  {alignedPublications.map((pub) => (
                    <article key={pub.id} className="py-5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#475569]">
                        <span>{pub.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{pub.publishedDate}</span>
                        {pub.isDemo && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#0369A1]">Demonstration</span>
                          </>
                        )}
                      </div>
                      <h3 className="mt-1.5 font-editorial text-lg font-semibold text-[#0F172A]">
                        {pub.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">{pub.abstract}</p>
                      <Link
                        to={`/research?sdg=${goal.number}`}
                        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7] hover:underline"
                      >
                        <span>Open in Research Library</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="p-6 bg-white border border-[#BAE6FD] rounded-xl">
              <h2 className="font-editorial text-lg font-semibold text-[#0F172A]">
                Related Focus Areas
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
                {goal.relatedFocusAreas.map((area) => (
                  <li key={area}>
                    <Link
                      to={`/projects?focus=${encodeURIComponent(area)}`}
                      className="hover:text-[#0284C7] transition-colors"
                    >
                      {area}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 bg-gradient-to-br from-[#0F172A] to-[#0369A1] text-white rounded-xl">
              <h2 className="font-editorial text-xl font-semibold">Contribute to Goal {goal.number}</h2>
              <p className="mt-2.5 text-sm text-[#E0F2FE] leading-relaxed">
                Share research interests, propose a local pilot blueprint, or connect with peers studying this goal.
              </p>
              <Link
                to="/join"
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0F172A] bg-[#38BDF8] rounded-lg hover:bg-[#7DD3FC] transition-colors"
              >
                <span>Join Our Movement</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>

        {/* Sequential Prev / Next Goal Navigation */}
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 mt-14 pt-8 border-t border-[#BAE6FD] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          {prevGoal ? (
            <Link
              to={`/sdg/${prevGoal.number}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0284C7] hover:text-[#0F172A]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>
                Goal {prevGoal.number}: {prevGoal.shortTitle}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {nextGoal && (
            <Link
              to={`/sdg/${nextGoal.number}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0284C7] hover:text-[#0F172A]"
            >
              <span>
                Goal {nextGoal.number}: {nextGoal.shortTitle}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
