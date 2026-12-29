import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import {
  deleteContactMessage,
  deleteMembershipApplication,
  updateContactStatus,
  updateMembershipStatus,
} from '../../lib/repository';
import { formatReadableError } from '../../lib/firebase';
import type {
  ContactMessage,
  ContactStatus,
  MembershipApplication,
  MembershipStatus,
  NewsletterSubscription,
} from '../../types';

interface AdminApplicationsTabProps {
  applications: MembershipApplication[];
  messages: ContactMessage[];
  subscribers: NewsletterSubscription[];
  onRefresh: () => Promise<void>;
}

export function AdminApplicationsTab({
  applications,
  messages,
  subscribers,
  onRefresh,
}: AdminApplicationsTabProps) {
  const [subTab, setSubTab] = useState<'members' | 'messages' | 'newsletter'>('members');
  const [error, setError] = useState('');
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: 'members' as const, label: `Membership Applications (${applications.length})` },
          { id: 'messages' as const, label: `Contact Inquiries (${messages.length})` },
          { id: 'newsletter' as const, label: `Newsletter (${subscribers.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id)}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              subTab === tab.id
                ? 'bg-[#0284C7] text-white'
                : 'bg-white border border-[#BAE6FD] text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {error && (
        <p className="p-3 text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg" role="alert">
          {error}
        </p>
      )}

      {subTab === 'members' && (
        <div className="space-y-4">
          {applications.length === 0 ? (
            <div className="p-10 text-center bg-white border border-[#BAE6FD] rounded-xl text-sm text-[#475569]">
              No membership applications submitted yet.
            </div>
          ) : (
            applications.map((app) => (
              <div key={app.id} className="p-6 bg-white border border-[#BAE6FD] rounded-xl space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <h3 className="font-editorial text-xl font-semibold text-[#0F172A]">
                      {app.fullName}
                    </h3>
                    <p className="text-xs text-[#475569] mt-0.5">
                      {app.email} · {app.country} · Age {app.ageRange} · {app.areaOfInterest}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      aria-label={`Review status for ${app.fullName}`}
                      value={app.status}
                      onChange={async (e) => {
                        setError('');
                        try {
                          await updateMembershipStatus(
                            app.id,
                            e.target.value as MembershipStatus,
                            notesDraft[app.id] ?? app.reviewerNotes ?? ''
                          );
                          await onRefresh();
                        } catch (err) {
                          setError(formatReadableError(err));
                        }
                      }}
                      className="px-3 py-1.5 text-xs font-medium bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg"
                    >
                      <option value="submitted">Submitted</option>
                      <option value="under_review">Under review</option>
                      <option value="accepted">Accepted</option>
                      <option value="declined">Declined</option>
                    </select>
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await deleteMembershipApplication(app.id);
                          await onRefresh();
                        } catch (err) {
                          setError(formatReadableError(err));
                        }
                      }}
                      aria-label={`Delete application from ${app.fullName}`}
                      className="p-2 text-[#475569] hover:text-red-700 hover:bg-red-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-xs text-[#475569]">
                  <span className="font-semibold text-[#0F172A]">Skills:</span> {app.skills}
                </p>
                <p className="text-sm text-[#334155] leading-relaxed">{app.motivation}</p>
                <div className="pt-3 border-t border-[#BAE6FD] flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={notesDraft[app.id] ?? app.reviewerNotes ?? ''}
                    onChange={(e) => setNotesDraft((d) => ({ ...d, [app.id]: e.target.value }))}
                    placeholder="Private reviewer note..."
                    className="flex-1 px-3 py-1.5 text-xs bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      setError('');
                      try {
                        await updateMembershipStatus(
                          app.id,
                          app.status,
                          notesDraft[app.id] ?? app.reviewerNotes ?? ''
                        );
                        await onRefresh();
                      } catch (err) {
                        setError(formatReadableError(err));
                      }
                    }}
                    className="px-4 py-1.5 text-xs font-semibold text-white bg-[#0284C7] rounded-lg hover:bg-[#0369A1] cursor-pointer whitespace-nowrap"
                  >
                    Save note
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {subTab === 'messages' && (
        <div className="space-y-4">
          {messages.length === 0 ? (
            <div className="p-10 text-center bg-white border border-[#BAE6FD] rounded-xl text-sm text-[#475569]">
              No contact inquiries yet.
            </div>
          ) : (
            messages.map((msg) => (
              <div key={msg.id} className="p-6 bg-white border border-[#BAE6FD] rounded-xl space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <h3 className="font-editorial text-lg font-semibold text-[#0F172A]">
                      {msg.fullName}
                    </h3>
                    <p className="text-xs text-[#475569]">
                      {msg.email}
                      {msg.organization ? ` · ${msg.organization}` : ''} · {msg.topic}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      aria-label={`Status for message from ${msg.fullName}`}
                      value={msg.status}
                      onChange={async (e) => {
                        try {
                          await updateContactStatus(msg.id, e.target.value as ContactStatus);
                          await onRefresh();
                        } catch (err) {
                          setError(formatReadableError(err));
                        }
                      }}
                      className="px-3 py-1.5 text-xs font-medium bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg"
                    >
                      <option value="new">New</option>
                      <option value="replied">Replied</option>
                      <option value="archived">Archived</option>
                    </select>
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await deleteContactMessage(msg.id);
                          await onRefresh();
                        } catch (err) {
                          setError(formatReadableError(err));
                        }
                      }}
                      aria-label={`Delete message from ${msg.fullName}`}
                      className="p-2 text-[#475569] hover:text-red-700 hover:bg-red-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-[#334155] leading-relaxed whitespace-pre-line">{msg.message}</p>
              </div>
            ))
          )}
        </div>
      )}

      {subTab === 'newsletter' && (
        <div className="bg-white border border-[#BAE6FD] rounded-xl divide-y divide-[#BAE6FD]">
          {subscribers.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#475569]">
              No newsletter subscribers yet.
            </div>
          ) : (
            subscribers.map((sub) => (
              <div key={sub.id} className="px-6 py-4 flex items-center justify-between gap-4 text-sm">
                <span className="font-medium text-[#0F172A]">{sub.email}</span>
                <span className="text-xs text-[#64748B]">Source: {sub.source}</span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
