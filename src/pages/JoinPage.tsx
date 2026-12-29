import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import {
  AGE_RANGES,
  FOCUS_AREA_NAMES,
  validateMembershipInput,
  type ValidationErrors,
} from '../constants/validation';
import { submitMembershipApplication } from '../lib/repository';
import { formatReadableError } from '../lib/firebase';
import { formatOrgLabel, usePageSeo } from '../components/SeoHead';
import type { AgeRange, FocusAreaName } from '../types';

type FieldKey = 'fullName' | 'email' | 'country' | 'ageRange' | 'areaOfInterest' | 'skills' | 'motivation';

export function JoinPage() {
  const { settings } = useAppContext();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    country: '',
    ageRange: '' as AgeRange | '',
    areaOfInterest: '' as FocusAreaName | '',
    skills: '',
    motivation: '',
  });
  const [errors, setErrors] = useState<ValidationErrors<FieldKey>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  usePageSeo(
    `Join Our Movement — ${formatOrgLabel(settings.orgName, settings.orgShortMark)}`,
    'Register as a youth member or volunteer to contribute research, advocacy, and community action across the 17 UN SDGs.'
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    const validation = validateMembershipInput(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const id = await submitMembershipApplication({
        fullName: form.fullName,
        email: form.email,
        country: form.country,
        ageRange: form.ageRange as AgeRange,
        areaOfInterest: form.areaOfInterest as FocusAreaName,
        skills: form.skills,
        motivation: form.motivation,
      });
      setSubmittedId(id);
    } catch (err) {
      setSubmitError(formatReadableError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-16 sm:py-20 bg-[#F0F9FF]">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium text-[#0369A1] mb-3">Join Our Movement</p>
          <h1 className="font-editorial text-4xl font-semibold text-[#0F172A] leading-tight">
            Membership & Volunteer Registration
          </h1>
          <p className="mt-4 text-[15px] text-[#475569] leading-relaxed">
            Applications are stored securely and accessible strictly to authorized administrators for review. We never sell, publish, or expose applicant personal information.
          </p>

          <div className="mt-8 pt-8 border-t border-[#BAE6FD] space-y-5 text-sm text-[#475569]">
            <div>
              <h2 className="font-semibold text-[#0F172A]">Who can apply?</h2>
              <p className="mt-1 leading-relaxed">
                Young people, students, emerging researchers, and allies committed to evidence-based, respectful collaboration around the UN Sustainable Development Goals.
              </p>
            </div>
            <div>
              <h2 className="font-semibold text-[#0F172A]">What happens next?</h2>
              <p className="mt-1 leading-relaxed">
                Submitted applications enter our review queue with a reference ID. An authorized coordinator reviews interest area alignment and skills before following up.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#BAE6FD] rounded-xl p-6 sm:p-9">
          {submittedId ? (
            <div className="py-6 space-y-4">
              <CheckCircle2 className="w-10 h-10 text-[#0284C7]" strokeWidth={1.6} aria-hidden="true" />
              <h2 className="font-editorial text-2xl font-semibold text-[#0F172A]">
                Application received
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                Thank you for applying to {settings.orgName}. Your membership registration has been securely saved for administrative review.
              </p>
              <p className="text-xs text-[#64748B] font-mono tabular-nums">
                Reference ID: {submittedId}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedId(null);
                  setForm({
                    fullName: '',
                    email: '',
                    country: '',
                    ageRange: '',
                    areaOfInterest: '',
                    skills: '',
                    motivation: '',
                  });
                }}
                className="mt-2 px-5 py-2.5 text-sm font-semibold text-[#0284C7] border border-[#BAE6FD] rounded-lg hover:border-[#0284C7] cursor-pointer"
              >
                Submit another application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="join-name" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                    Full name
                  </label>
                  <input
                    id="join-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg focus:border-[#0284C7] outline-none"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.fullName)}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-700" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="join-email" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                    Email address
                  </label>
                  <input
                    id="join-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg focus:border-[#0284C7] outline-none"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-700" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="join-country" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                    Country
                  </label>
                  <input
                    id="join-country"
                    type="text"
                    value={form.country}
                    onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))}
                    placeholder="e.g., Kenya, Canada, India"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg focus:border-[#0284C7] outline-none"
                    autoComplete="country-name"
                    aria-invalid={Boolean(errors.country)}
                  />
                  {errors.country && (
                    <p className="mt-1 text-xs text-red-700" role="alert">
                      {errors.country}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="join-age" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                    Age range
                  </label>
                  <select
                    id="join-age"
                    value={form.ageRange}
                    onChange={(e) => setForm((f) => ({ ...f, ageRange: e.target.value as AgeRange }))}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg focus:border-[#0284C7] outline-none"
                    aria-invalid={Boolean(errors.ageRange)}
                  >
                    <option value="">Select age range</option>
                    {AGE_RANGES.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                  {errors.ageRange && (
                    <p className="mt-1 text-xs text-red-700" role="alert">
                      {errors.ageRange}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="join-interest" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                  Area of interest
                </label>
                <select
                  id="join-interest"
                  value={form.areaOfInterest}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, areaOfInterest: e.target.value as FocusAreaName }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg focus:border-[#0284C7] outline-none"
                  aria-invalid={Boolean(errors.areaOfInterest)}
                >
                  <option value="">Select focus area</option>
                  {FOCUS_AREA_NAMES.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
                {errors.areaOfInterest && (
                  <p className="mt-1 text-xs text-red-700" role="alert">
                    {errors.areaOfInterest}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="join-skills" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                  Skills & experience
                </label>
                <input
                  id="join-skills"
                  type="text"
                  value={form.skills}
                  onChange={(e) => setForm((f) => ({ ...f, skills: e.target.value }))}
                  placeholder="e.g., research writing, data analysis, translation, community organizing"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg focus:border-[#0284C7] outline-none"
                  aria-invalid={Boolean(errors.skills)}
                />
                {errors.skills && (
                  <p className="mt-1 text-xs text-red-700" role="alert">
                    {errors.skills}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="join-motivation" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                  Why would you like to join?
                </label>
                <textarea
                  id="join-motivation"
                  rows={5}
                  value={form.motivation}
                  onChange={(e) => setForm((f) => ({ ...f, motivation: e.target.value }))}
                  placeholder="Tell us about the SDG issues you care about and how you hope to contribute."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg focus:border-[#0284C7] outline-none resize-y"
                  aria-invalid={Boolean(errors.motivation)}
                />
                {errors.motivation && (
                  <p className="mt-1 text-xs text-red-700" role="alert">
                    {errors.motivation}
                  </p>
                )}
              </div>

              {submitError && (
                <p className="p-3 text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg" role="alert">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-7 py-3 text-sm font-semibold text-white bg-[#0284C7] rounded-lg hover:bg-[#0369A1] transition-colors cursor-pointer disabled:opacity-60"
              >
                {submitting ? 'Submitting application...' : 'Submit Membership Application'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
