import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, Lock, ShieldCheck, Workflow } from 'lucide-react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { BrandLogo } from '../components/BrandMark';

interface GetInTouchPageProps {
  initialEmail?: string;
  onNavigateHome: () => void;
  onNavigateDashboard: () => void;
  onNavigateSignIn: () => void;
}

export function GetInTouchPage({
  initialEmail = '',
  onNavigateHome,
  onNavigateDashboard,
  onNavigateSignIn,
}: GetInTouchPageProps) {
  const { user } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState(initialEmail);
  const [organization, setOrganization] = useState('');
  const [ventureStage, setVentureStage] = useState('Venture Studio');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  useEffect(() => {
    if (initialEmail) {
      setEmail(initialEmail);
    }
  }, [initialEmail]);

  useEffect(() => {
    if (user) {
      if (!name && user.displayName) setName(user.displayName);
      if (!email && user.email) setEmail(user.email);
    }
  }, [user, name, email]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim().slice(0, 120);
    const trimmedEmail = email.trim().slice(0, 200);
    const trimmedOrg = organization.trim().slice(0, 120);
    const trimmedStage = ventureStage.trim().slice(0, 80);
    const trimmedMsg = message.trim().slice(0, 1500);

    if (trimmedName.length < 2) {
      setError('Please provide your full name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid work email address.');
      return;
    }

    if (!trimmedOrg) {
      setError('Please enter your organization or venture studio name.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          organization: trimmedOrg,
          ventureStage: trimmedStage,
          message: trimmedMsg,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.error || 'Unable to submit your request.');
        setSubmitting(false);
        return;
      }

      if (user && user.emailVerified) {
        try {
          await addDoc(collection(db, 'inquiries'), {
            ownerId: user.uid,
            name: trimmedName,
            email: trimmedEmail,
            organization: trimmedOrg,
            ventureStage: trimmedStage,
            message: trimmedMsg,
            status: 'new',
            createdAt: serverTimestamp(),
          });
        } catch (fsError) {
          handleFirestoreError(fsError, OperationType.CREATE, 'inquiries');
        }
      }

      setReferenceId(data.referenceId);
      setSubmitting(false);
    } catch {
      setError('Unable to reach Meridian servers. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#fafafa] text-[#141414] py-12 sm:py-16 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#525252] hover:text-[#141414] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Meridian</span>
          </button>

          {user ? (
            <button
              type="button"
              onClick={onNavigateDashboard}
              className="text-[13.5px] font-medium text-[#141414] hover:underline cursor-pointer"
            >
              Open dashboard
            </button>
          ) : (
            <button
              type="button"
              onClick={onNavigateSignIn}
              className="text-[13.5px] font-medium text-[#141414] hover:underline cursor-pointer"
            >
              Sign in with Google
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-14 items-start">
          {/* Left Editorial Context Column */}
          <div className="pt-2">
            <BrandLogo
              markClassName="w-6 h-6 text-[#141414]"
              textClassName="text-[22px] font-semibold tracking-tight text-[#141414]"
            />

            <h1 className="mt-6 text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#141414]">
              Get in touch with our team
            </h1>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#525252] max-w-md">
              Deploy Meridian across your organization ventures with dedicated tenant isolation, custom internal connectors, and policy guardrails.
            </p>

            <div className="mt-10 space-y-6 border-t border-black/[0.08] pt-8">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-white border border-black/[0.08] flex items-center justify-center shrink-0">
                  <Workflow className="w-4 h-4 text-[#141414]" />
                </div>
                <div>
                  <h2 className="text-[15px] font-semibold text-[#141414]">
                    01. Venture Architecture Mapping
                  </h2>
                  <p className="mt-1 text-[13.5px] text-[#525252] leading-relaxed">
                    We map your existing Slack, Gmail, ERP, and warehouse connectors across each subsidiary or venture pod.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-white border border-black/[0.08] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4 text-[#141414]" />
                </div>
                <div>
                  <h2 className="text-[15px] font-semibold text-[#141414]">
                    02. Policy &amp; Guardrail Setup
                  </h2>
                  <p className="mt-1 text-[13.5px] text-[#525252] leading-relaxed">
                    Configure SAML SSO, spend ceilings, PII masking, and Splunk/SIEM audit streaming from day one.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-white border border-black/[0.08] flex items-center justify-center shrink-0">
                  <Lock className="w-4 h-4 text-[#141414]" />
                </div>
                <div>
                  <h2 className="text-[15px] font-semibold text-[#141414]">
                    03. Private VPC or Managed Cloud
                  </h2>
                  <p className="mt-1 text-[13.5px] text-[#525252] leading-relaxed">
                    Run inside your private cloud boundary or Meridian’s SOC 2 Type II enterprise cloud.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="rounded-2xl bg-white border border-black/[0.08] shadow-[0_20px_50px_rgba(15,23,42,0.06)] p-6 sm:p-8">
            {referenceId ? (
              <div className="py-8 text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="mt-4 text-[22px] font-semibold tracking-tight text-[#141414]">
                  Inquiry received
                </h2>
                <p className="mt-2 text-[14.5px] text-[#525252] leading-relaxed max-w-sm mx-auto">
                  Thank you, <strong className="text-[#141414]">{name}</strong>. Our venture solutions engineers will reach out to <strong className="text-[#141414]">{email}</strong> within one business day.
                </p>
                <div className="mt-4 inline-block rounded-lg bg-[#f4f4f5] px-3.5 py-1.5 text-[12px] font-mono text-[#404040] tabular-nums">
                  Reference: {referenceId}
                </div>
                <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
                  {user ? (
                    <button
                      type="button"
                      onClick={onNavigateDashboard}
                      className="px-5 py-2.5 rounded-xl bg-[#141414] text-white text-[14px] font-medium hover:bg-[#262626] cursor-pointer"
                    >
                      View in Dashboard
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onNavigateSignIn}
                      className="px-5 py-2.5 rounded-xl bg-[#141414] text-white text-[14px] font-medium hover:bg-[#262626] cursor-pointer"
                    >
                      Sign in with Google
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setReferenceId(null);
                      setMessage('');
                    }}
                    className="px-5 py-2.5 rounded-xl border border-black/[0.1] bg-white text-[#141414] text-[14px] font-medium hover:bg-[#fafafa] cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h2 className="text-[20px] font-semibold tracking-tight text-[#141414]">
                    Request organization access
                  </h2>
                  <p className="mt-1 text-[13.5px] text-[#666666]">
                    Tell us about your ventures and what your teams want to automate.
                  </p>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] text-red-800"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12.5px] font-medium text-[#404040] mb-1.5">
                      Full name
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={120}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aditi Verma"
                      className="w-full rounded-xl border border-black/[0.12] px-3.5 py-2.5 text-[14px] text-[#141414] placeholder:text-[#a3a3a3] focus:outline-none focus:ring-2 focus:ring-[#141414]/15 focus:border-[#141414]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12.5px] font-medium text-[#404040] mb-1.5">
                      Work email
                    </label>
                    <input
                      type="email"
                      required
                      maxLength={200}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="aditi@company.com"
                      className="w-full rounded-xl border border-black/[0.12] px-3.5 py-2.5 text-[14px] text-[#141414] placeholder:text-[#a3a3a3] focus:outline-none focus:ring-2 focus:ring-[#141414]/15 focus:border-[#141414]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12.5px] font-medium text-[#404040] mb-1.5">
                      Organization
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={120}
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Meridian Ventures"
                      className="w-full rounded-xl border border-black/[0.12] px-3.5 py-2.5 text-[14px] text-[#141414] placeholder:text-[#a3a3a3] focus:outline-none focus:ring-2 focus:ring-[#141414]/15 focus:border-[#141414]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12.5px] font-medium text-[#404040] mb-1.5">
                      Organization type
                    </label>
                    <select
                      value={ventureStage}
                      onChange={(e) => setVentureStage(e.target.value)}
                      className="w-full rounded-xl border border-black/[0.12] bg-white px-3.5 py-2.5 text-[14px] text-[#141414] focus:outline-none focus:ring-2 focus:ring-[#141414]/15 focus:border-[#141414]"
                    >
                      <option value="Venture Studio">Venture Studio</option>
                      <option value="Corporate Ventures">Corporate Ventures</option>
                      <option value="Holding Company">Holding Company</option>
                      <option value="Enterprise Portfolio">Enterprise Portfolio</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[12.5px] font-medium text-[#404040] mb-1.5">
                    What would your teams like to build?
                  </label>
                  <textarea
                    rows={4}
                    maxLength={1500}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Month-end reconciliation workflows, support triage agents, portfolio KPI reporting..."
                    className="w-full rounded-xl border border-black/[0.12] px-3.5 py-2.5 text-[14px] text-[#141414] placeholder:text-[#a3a3a3] focus:outline-none focus:ring-2 focus:ring-[#141414]/15 focus:border-[#141414] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 px-5 rounded-xl bg-[#141414] text-white text-[14.5px] font-medium hover:bg-[#262626] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting ? 'Sending inquiry...' : 'Submit request'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
