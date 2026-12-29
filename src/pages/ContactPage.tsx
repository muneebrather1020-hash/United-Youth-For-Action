import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Mail } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import {
  INQUIRY_TOPICS,
  validateContactInput,
  type ValidationErrors,
} from '../constants/validation';
import { submitContactMessage } from '../lib/repository';
import { formatReadableError } from '../lib/firebase';
import { NewsletterForm } from '../components/NewsletterForm';
import { formatOrgLabel, usePageSeo } from '../components/SeoHead';
import type { InquiryTopic } from '../types';

type FieldKey = 'fullName' | 'email' | 'organization' | 'topic' | 'message';

export function ContactPage() {
  const { settings } = useAppContext();
  const [searchParams] = useSearchParams();
  const initialTopic = searchParams.get('topic') ?? 'General Inquiry';

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    organization: '',
    topic: (INQUIRY_TOPICS.includes(initialTopic as InquiryTopic)
      ? initialTopic
      : 'General Inquiry') as InquiryTopic,
    message: '',
  });
  const [errors, setErrors] = useState<ValidationErrors<FieldKey>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  usePageSeo(
    `Contact Us — ${formatOrgLabel(settings.orgName, settings.orgShortMark)}`,
    'Reach out for research collaboration, project partnerships, institutional dialogue, or general inquiries.'
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    const validation = validateContactInput(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const id = await submitContactMessage({
        fullName: form.fullName,
        email: form.email,
        organization: form.organization,
        topic: form.topic,
        message: form.message,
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
        <div className="lg:col-span-5 space-y-8">
          <div>
            <p className="text-xs font-medium text-[#0369A1] mb-3">Contact Us</p>
            <h1 className="font-editorial text-4xl font-semibold text-[#0F172A] leading-tight">
              Start a conversation.
            </h1>
            <p className="mt-4 text-[15px] text-[#475569] leading-relaxed">
              Use this form for research collaboration, project proposals, institutional inquiries, or general questions. Messages are stored securely for authorized staff review.
            </p>
          </div>

          <div className="pt-6 border-t border-[#BAE6FD] space-y-4 text-sm text-[#475569]">
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#0284C7] shrink-0" aria-hidden="true" />
              <a
                href={`mailto:${settings.contactEmail}`}
                className="font-medium text-[#0F172A] hover:text-[#0284C7]"
              >
                {settings.contactEmail}
              </a>
            </div>
            {settings.headquartersNote && <p className="text-xs text-[#64748B]">{settings.headquartersNote}</p>}
          </div>

          <div className="pt-6 border-t border-[#BAE6FD]">
            <h2 className="text-sm font-semibold text-[#0F172A] mb-3">Social Channels</h2>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#0284C7] font-medium">
              {settings.socialLinkedIn && (
                <a href={settings.socialLinkedIn} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  LinkedIn
                </a>
              )}
              {settings.socialX && (
                <a href={settings.socialX} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  X / Twitter
                </a>
              )}
              {settings.socialInstagram && (
                <a href={settings.socialInstagram} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  Instagram
                </a>
              )}
              {settings.socialYouTube && (
                <a href={settings.socialYouTube} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  YouTube
                </a>
              )}
            </div>
          </div>

          <div className="p-6 bg-white border border-[#BAE6FD] rounded-xl">
            <h2 className="font-editorial text-lg font-semibold text-[#0F172A] mb-2">
              Newsletter
            </h2>
            <p className="text-xs text-[#475569] mb-4">
              Follow quarterly research highlights and open calls.
            </p>
            <NewsletterForm source="contact-page" />
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#BAE6FD] rounded-xl p-6 sm:p-9">
          {submittedId ? (
            <div className="py-6 space-y-4">
              <CheckCircle2 className="w-10 h-10 text-[#0284C7]" strokeWidth={1.6} aria-hidden="true" />
              <h2 className="font-editorial text-2xl font-semibold text-[#0F172A]">Message sent</h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                Thank you for contacting {settings.orgName}. Your inquiry has been recorded securely for our team to review.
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
                    organization: '',
                    topic: 'General Inquiry',
                    message: '',
                  });
                }}
                className="mt-2 px-5 py-2.5 text-sm font-semibold text-[#0284C7] border border-[#BAE6FD] rounded-lg hover:border-[#0284C7] cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                    Full name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg focus:border-[#0284C7] outline-none"
                    aria-invalid={Boolean(errors.fullName)}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-700" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg focus:border-[#0284C7] outline-none"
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
                  <label htmlFor="contact-org" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                    Organization (optional)
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={form.organization}
                    onChange={(e) => setForm((f) => ({ ...f, organization: e.target.value }))}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg focus:border-[#0284C7] outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                    Inquiry topic
                  </label>
                  <select
                    id="contact-topic"
                    value={form.topic}
                    onChange={(e) => setForm((f) => ({ ...f, topic: e.target.value as InquiryTopic }))}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg focus:border-[#0284C7] outline-none"
                  >
                    {INQUIRY_TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Share details about your inquiry, partnership idea, or question."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg focus:border-[#0284C7] outline-none resize-y"
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-700" role="alert">
                    {errors.message}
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
                {submitting ? 'Sending message...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
