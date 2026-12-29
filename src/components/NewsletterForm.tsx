import { useState, type FormEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { isValidEmailAddress } from '../constants/validation';
import { submitNewsletterSubscription } from '../lib/repository';
import { formatReadableError } from '../lib/firebase';

export function NewsletterForm({ source = 'footer', dark = false }: { source?: string; dark?: boolean }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!isValidEmailAddress(trimmed)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setFeedback('');
    try {
      await submitNewsletterSubscription(trimmed, source);
      setStatus('success');
      setEmail('');
      setFeedback('Subscribed. Thank you for following our updates.');
    } catch (err) {
      setStatus('error');
      setFeedback(formatReadableError(err));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full" noValidate>
      <label htmlFor={`newsletter-${source}`} className="sr-only">
        Email address for newsletter updates
      </label>
      <div className="flex flex-col sm:flex-row gap-2.5">
        <input
          id={`newsletter-${source}`}
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== 'idle') setStatus('idle');
          }}
          placeholder="Enter your email address"
          disabled={status === 'submitting'}
          className={`flex-1 min-w-0 px-4 py-2.5 text-sm rounded-lg border outline-none transition-colors ${
            dark
              ? 'bg-white/10 border-[#38BDF8]/30 text-white placeholder:text-slate-300/75 focus:border-[#38BDF8]'
              : 'bg-white border-[#BAE6FD] text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0284C7]'
          }`}
          autoComplete="email"
        />
        <button
          type="submit"
          disabled={status === 'submitting'}
          className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 ${
            dark
              ? 'bg-[#38BDF8] text-[#0F172A] hover:bg-[#7DD3FC]'
              : 'bg-[#0284C7] text-white hover:bg-[#0369A1]'
          }`}
        >
          {status === 'submitting' ? (
            'Saving...'
          ) : status === 'success' ? (
            <>
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>Subscribed</span>
            </>
          ) : (
            <>
              <span>Subscribe</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
      {feedback && (
        <p
          role={status === 'error' ? 'alert' : 'status'}
          className={`mt-2 text-xs ${
            status === 'error'
              ? dark
                ? 'text-red-200'
                : 'text-red-700'
              : dark
                ? 'text-[#7DD3FC]'
                : 'text-[#0369A1]'
          }`}
        >
          {feedback}
        </p>
      )}
    </form>
  );
}
