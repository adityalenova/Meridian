import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Lock, ShieldCheck, Sparkles } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { BrandLogo } from '../components/BrandMark';
import type { LegalRoute } from '../components/FaqFooterSection';

interface SignInPageProps {
  onNavigateHome: () => void;
  onNavigateDashboard: () => void;
  onOpenGetInTouch: (email?: string) => void;
  onOpenLegal: (route: LegalRoute) => void;
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
      <path
        d="M21.8 12.23c0-.71-.06-1.4-.18-2.06H12v3.9h5.49a4.7 4.7 0 0 1-2.04 3.08v2.56h3.3c1.93-1.78 3.05-4.4 3.05-7.48z"
        fill="#4285F4"
      />
      <path
        d="M12 22c2.76 0 5.07-.91 6.76-2.48l-3.3-2.56c-.91.61-2.08.98-3.46.98-2.66 0-4.91-1.8-5.72-4.21H2.87v2.64A10 10 0 0 0 12 22z"
        fill="#34A853"
      />
      <path
        d="M6.28 13.73A6.01 6.01 0 0 1 5.96 12c0-.6.11-1.18.32-1.73V7.63H2.87A10 10 0 0 0 2 12c0 1.61.39 3.14 1.07 4.37l3.21-2.64z"
        fill="#FBBC05"
      />
      <path
        d="M12 6.06c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.06 2.99 14.76 2 12 2a10 10 0 0 0-9.13 5.63l3.41 2.64c.81-2.41 3.06-4.21 5.72-4.21z"
        fill="#EA4335"
      />
    </svg>
  );
}

const WORKSPACE_GUARANTEES = [
  'Scoped Google & SAML SSO with isolated per-venture tenant keys',
  'Live spend caps, deterministic PII redaction, and SIEM audit trails',
  'Unified MCP & REST connector access across 1,100+ enterprise systems',
];

export function SignInPage({
  onNavigateHome,
  onNavigateDashboard,
  onOpenGetInTouch,
  onOpenLegal,
}: SignInPageProps) {
  const { user, authReady, signingIn, authError, signInWithGoogle, clearAuthError } = useAuth();
  const [workEmail, setWorkEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  useEffect(() => {
    if (authReady && user) {
      onNavigateDashboard();
    }
  }, [authReady, user, onNavigateDashboard]);

  const handleGoogleSignIn = async () => {
    clearAuthError();
    const signedInUser = await signInWithGoogle();
    if (signedInUser) {
      onNavigateDashboard();
    }
  };

  const handleOnboardingRequest = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = workEmail.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setEmailError('Please enter a valid work email address.');
      return;
    }
    setEmailError('');
    onOpenGetInTouch(trimmed);
  };

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#fafafa] text-[#141414] flex flex-col justify-center px-5 sm:px-8 py-10 sm:py-14">
      <div className="max-w-5xl w-full mx-auto">
        <button
          type="button"
          onClick={onNavigateHome}
          className="mb-6 inline-flex items-center gap-2 text-[14px] font-medium text-[#525252] hover:text-[#141414] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Meridian</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-black/[0.08] bg-white shadow-[0_28px_70px_rgba(15,23,42,0.08)]">
          {/* Left Obsidian Venture Security & Architecture Column */}
          <div className="lg:col-span-5 bg-[#09090b] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div
              className="absolute inset-0 pointer-events-none opacity-45"
              style={{
                background:
                  'radial-gradient(circle at 20% 18%, rgba(255,255,255,0.12), transparent 55%), radial-gradient(circle at 85% 90%, rgba(167,139,250,0.16), transparent 50%)',
              }}
              aria-hidden="true"
            />

            <div className="relative z-10">
              <BrandLogo
                markClassName="w-6 h-6 text-white"
                textClassName="text-[21px] font-semibold tracking-tight text-white"
              />

              <h2 className="mt-8 text-[26px] sm:text-[30px] font-medium leading-[1.15] tracking-[-0.025em] text-white">
                One control plane for every venture.
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-neutral-400">
                Launch internal apps, autonomous agents, and MCP workflows inside strict enterprise boundaries.
              </p>

              <ul className="mt-8 space-y-4">
                {WORKSPACE_GUARANTEES.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[13.5px] leading-[1.5] text-neutral-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mt-10 pt-6 border-t border-white/10">
              <div className="rounded-xl bg-white/[0.05] border border-white/10 p-4">
                <div className="flex items-center justify-between text-[12px] text-neutral-400">
                  <span className="inline-flex items-center gap-1.5 font-medium text-neutral-200">
                    <Lock className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Zero-egress boundary</span>
                  </span>
                  <span className="font-mono text-[11px] text-neutral-400">SOC 2 · SAML</span>
                </div>
                <p className="mt-2 text-[12.5px] leading-[1.5] text-neutral-400">
                  Every signed-in session inherits organization permissions and real-time budget enforcement automatically.
                </p>
              </div>
            </div>
          </div>

          {/* Right Authentication Panel */}
          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
            <div className="max-w-md w-full mx-auto">
              <div className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#525252]">
                <Sparkles className="w-3.5 h-3.5 text-[#141414]" />
                <span>Meridian Organization Access</span>
              </div>

              <h1 className="mt-2 text-[28px] sm:text-[32px] font-semibold tracking-[-0.025em] text-[#141414]">
                Sign in to your workspace
              </h1>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#525252]">
                Authenticate with your organization Google account to access live venture dashboards, workflows, and audit controls.
              </p>

              {authError && (
                <div
                  role="alert"
                  className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-800"
                >
                  {authError}
                </div>
              )}

              <button
                type="button"
                disabled={signingIn || !authReady}
                onClick={handleGoogleSignIn}
                className="mt-7 w-full flex items-center justify-center gap-3 px-5 py-3.5 rounded-xl border border-black/[0.15] bg-white hover:bg-[#fafafa] active:scale-[0.99] text-[15px] font-medium text-[#141414] shadow-xs disabled:opacity-60 transition-all cursor-pointer"
              >
                <GoogleMark />
                <span>{signingIn ? 'Signing in with Google...' : 'Continue with Google'}</span>
              </button>

              <div className="my-7 flex items-center gap-3">
                <div className="h-px flex-1 bg-black/[0.08]" />
                <span className="text-[12px] font-medium text-[#737373]">
                  Need an organization workspace?
                </span>
                <div className="h-px flex-1 bg-black/[0.08]" />
              </div>

              <form onSubmit={handleOnboardingRequest} noValidate className="space-y-3">
                <label htmlFor="signin-work-email" className="block text-[13px] font-medium text-[#404040]">
                  Provision new venture tenant with work email
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    id="signin-work-email"
                    type="email"
                    value={workEmail}
                    onChange={(e) => {
                      setWorkEmail(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    placeholder="alex@company.com"
                    className="flex-1 px-4 py-2.5 rounded-xl border border-black/[0.14] bg-[#fafafa] focus:bg-white text-[14px] text-[#141414] placeholder:text-[#a3a3a3] focus:outline-none focus:ring-2 focus:ring-[#141414]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#141414] hover:bg-[#262626] text-white text-[13.5px] font-medium transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Request access</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                {emailError && <p className="text-[12.5px] text-red-600">{emailError}</p>}
              </form>

              <div className="mt-7 pt-5 border-t border-black/[0.06] flex items-start gap-2.5 text-[12.5px] text-[#666666]">
                <ShieldCheck className="w-4 h-4 text-[#141414] shrink-0 mt-0.5" />
                <span>
                  Protected by verified OAuth 2.0 tokens and isolated tenant boundaries for every portfolio company.
                </span>
              </div>

              <p className="mt-5 text-[12.5px] text-[#737373]">
                By continuing, you agree to Meridian’s{' '}
                <a
                  href="/terms-of-service"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenLegal('terms');
                  }}
                  className="text-[#141414] hover:underline"
                >
                  Terms of service
                </a>{' '}
                and{' '}
                <a
                  href="/privacy-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenLegal('privacy');
                  }}
                  className="text-[#141414] hover:underline"
                >
                  Privacy policy
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
