import { useState, type FormEvent } from 'react';
import { ChevronRight } from 'lucide-react';
import heroCelArchImg from '../assets/images/hero_cel_arch_1796562881973.jpg';
import type { LegalRoute } from './FaqFooterSection';

interface HeroSectionProps {
  isSignedIn: boolean;
  signingIn: boolean;
  userEmail?: string | null;
  onGoogleSignInOrDashboard: () => void;
  onOpenGetInTouch: (email?: string) => void;
  onOpenLegal: (route: LegalRoute) => void;
}

function GoogleGIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[17px] h-[17px] shrink-0" aria-hidden="true">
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

const OFFICIAL_PARTNER_LOGOS = [
  {
    id: 'google',
    name: 'Google',
    mark: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 fill-current" aria-hidden="true">
        <path d="M12.24 10.285V14.4h6.806c-.275 1.765-2.056 5.174-6.806 5.174-4.095 0-7.439-3.389-7.439-7.574s3.345-7.574 7.439-7.574c2.33 0 3.891.989 4.785 1.849l3.254-3.138C18.189 1.186 15.479 0 12.24 0c-6.635 0-12 5.365-12 12s5.365 12 12 12c6.926 0 11.52-4.869 11.52-11.726 0-.788-.085-1.39-.189-1.989H12.24z" />
      </svg>
    ),
    label: 'Google',
    labelClass: 'font-semibold tracking-[-0.02em]',
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    mark: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 fill-current" aria-hidden="true">
        <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017L3.674 20H0L6.57 3.52zm4.132 9.959L8.453 7.687 6.205 13.48h4.496z" />
      </svg>
    ),
    label: 'ANTHROPIC',
    labelClass: 'font-semibold tracking-[0.06em] text-[13px]',
  },
  {
    id: 'openai',
    name: 'OpenAI',
    mark: (
      <svg
        viewBox="0 0 24 24"
        className="w-[17px] h-[17px] shrink-0 fill-none stroke-current"
        strokeWidth="1.75"
        aria-hidden="true"
      >
        <path d="M12 3.2c1.8 0 3.4 1 4.2 2.6a4.7 4.7 0 0 1 4.6 4.7c0 1.4-.6 2.7-1.6 3.6a4.7 4.7 0 0 1-2.6 6.4 4.7 4.7 0 0 1-4.6.4 4.7 4.7 0 0 1-4.6-.4 4.7 4.7 0 0 1-2.6-6.4A4.7 4.7 0 0 1 3.2 10.5a4.7 4.7 0 0 1 4.6-4.7A4.7 4.7 0 0 1 12 3.2Z" />
        <path d="M12 8.2v7.6M8.7 10.1l6.6 3.8M15.3 10.1l-6.6 3.8" strokeLinecap="round" />
      </svg>
    ),
    label: 'OpenAI',
    labelClass: 'font-semibold tracking-[-0.02em]',
  },
  {
    id: 'stripe',
    name: 'Stripe',
    mark: null,
    label: 'stripe',
    labelClass: 'font-extrabold tracking-[-0.05em] text-[19px] leading-none',
  },
  {
    id: 'linear',
    name: 'Linear',
    mark: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4.8 13.7l5.5 5.5M4 10.8l9.2 9.2M4.8 8l11.2 11.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    label: 'Linear',
    labelClass: 'font-semibold tracking-[-0.02em]',
  },
  {
    id: 'github',
    name: 'GitHub',
    mark: (
      <svg viewBox="0 0 24 24" className="w-[17px] h-[17px] shrink-0 fill-current" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.55-1.13-4.55-5.05 0-1.12.39-2.03 1.03-2.74-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.5.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.71 1.03 1.62 1.03 2.74 0 3.93-2.34 4.79-4.57 5.04.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2z"
        />
      </svg>
    ),
    label: 'GitHub',
    labelClass: 'font-semibold tracking-[-0.02em]',
  },
  {
    id: 'slack',
    name: 'Slack',
    mark: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 fill-current" aria-hidden="true">
        <path d="M5.04 15.15a2.1 2.1 0 1 1-2.1-2.1h2.1v2.1zm1.06 0a2.1 2.1 0 0 1 4.2 0v5.25a2.1 2.1 0 0 1-4.2 0v-5.25z" />
        <path d="M8.2 5.04a2.1 2.1 0 1 1 2.1-2.1v2.1H8.2zm0 1.06a2.1 2.1 0 0 1 0 4.2H2.95a2.1 2.1 0 0 1 0-4.2H8.2z" />
        <path d="M18.31 8.2a2.1 2.1 0 1 1 2.1 2.1h-2.1V8.2zm-1.06 0a2.1 2.1 0 0 1-4.2 0V2.95a2.1 2.1 0 0 1 4.2 0V8.2z" />
        <path d="M15.15 18.31a2.1 2.1 0 1 1-2.1 2.1v-2.1h2.1zm0-1.06a2.1 2.1 0 0 1 0-4.2h5.25a2.1 2.1 0 0 1 0 4.2h-5.25z" />
      </svg>
    ),
    label: 'slack',
    labelClass: 'font-bold tracking-[-0.03em] text-[16px]',
  },
  {
    id: 'snowflake',
    name: 'Snowflake',
    mark: (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 shrink-0 stroke-current fill-none"
        strokeWidth="1.9"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" />
      </svg>
    ),
    label: 'snowflake',
    labelClass: 'font-medium tracking-[-0.015em]',
  },
  {
    id: 'notion',
    name: 'Notion',
    mark: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="3" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <path d="M8.5 16.5V7.5h1.8l3.8 5.6V7.5h1.7v9h-1.8l-3.8-5.6v5.6H8.5z" fill="currentColor" />
      </svg>
    ),
    label: 'Notion',
    labelClass: 'font-semibold tracking-[-0.02em]',
  },
  {
    id: 'asana',
    name: 'Asana',
    mark: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 fill-current" aria-hidden="true">
        <circle cx="12" cy="7.2" r="3.1" />
        <circle cx="6.8" cy="16" r="3.1" />
        <circle cx="17.2" cy="16" r="3.1" />
      </svg>
    ),
    label: 'asana',
    labelClass: 'font-semibold tracking-[-0.015em]',
  },
];

const SKY_MOTES = [
  { left: '8%', bottom: '24%', delay: '0s', duration: '6.2s', size: 'w-2 h-2' },
  { left: '16%', bottom: '32%', delay: '1.1s', duration: '7.1s', size: 'w-1.5 h-1.5' },
  { left: '24%', bottom: '20%', delay: '2.3s', duration: '6.8s', size: 'w-2 h-2' },
  { left: '33%', bottom: '29%', delay: '0.6s', duration: '7.5s', size: 'w-1.5 h-1.5' },
  { left: '64%', bottom: '28%', delay: '1.7s', duration: '6.9s', size: 'w-2 h-2' },
  { left: '72%', bottom: '21%', delay: '3.1s', duration: '7.6s', size: 'w-1.5 h-1.5' },
  { left: '81%', bottom: '30%', delay: '0.9s', duration: '6.4s', size: 'w-2 h-2' },
  { left: '90%', bottom: '25%', delay: '2.6s', duration: '7.2s', size: 'w-1.5 h-1.5' },
];

export function HeroSection({
  isSignedIn,
  signingIn,
  userEmail,
  onGoogleSignInOrDashboard,
  onOpenGetInTouch,
  onOpenLegal,
}: HeroSectionProps) {
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [workEmail, setWorkEmail] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({ x: nx, y: ny });
  };

  const handleContinueSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = workEmail.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setEmailError('Enter a valid work email address.');
      return;
    }
    setEmailError(null);
    onOpenGetInTouch(cleaned);
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      className="relative overflow-hidden text-white min-h-[680px] sm:min-h-[760px] lg:min-h-[820px] flex flex-col justify-between bg-gradient-to-b from-[#247be5] via-[#4596ee] to-[#74b7f5]"
    >
      {/* Cel-Shaded Animated Illustrated Sky, Wind Ribbons, Mint Trees & Triumphal Arch */}
      <img
        src={heroCelArchImg}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        style={{
          transform: `translate3d(${parallax.x * -6}px, ${parallax.y * -4}px, 0) scale(1.03)`,
        }}
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-bottom transition-transform duration-500 ease-out"
      />

      {/* Animated Atmospheric Sky Overlay (Drifting Wind Ribbons, Sun Shimmer, Distant Birds & Pollen Motes) */}
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(${parallax.x * 8}px, ${parallax.y * 5}px, 0)`,
        }}
        className="pointer-events-none select-none absolute inset-0 transition-transform duration-500 ease-out"
      >
        {/* Warm daylight glow breathing behind the central arch horizon */}
        <div
          className="animate-sun-breathe absolute left-1/2 bottom-[22%] -translate-x-1/2 w-[520px] sm:w-[760px] h-[260px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(255,255,255,0.42) 0%, rgba(186,230,253,0.16) 55%, transparent 75%)',
          }}
        />

        {/* Animated cel wind-ribbon streams, breeze streaks & gliding birds */}
        <svg
          viewBox="0 0 1440 520"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-10 w-full h-[68%] opacity-75"
        >
          <path
            d="M-100 205 C 250 170, 580 315, 960 262 C 1180 232, 1340 135, 1540 50 L 1540 84 C 1330 175, 1140 278, 930 298 C 550 332, 230 212, -100 236 Z"
            fill="rgba(255,255,255,0.24)"
            className="animate-wind-drift"
          />
          <path
            d="M-80 295 C 240 270, 560 368, 940 342 C 1160 326, 1340 245, 1520 172 L 1520 202 C 1320 278, 1130 358, 900 372 C 520 392, 210 305, -80 326 Z"
            fill="rgba(255,255,255,0.18)"
            className="animate-wind-drift-reverse"
          />

          {/* Flowing animated air-current streaks gliding smoothly across sky */}
          <path
            d="M -60 225 C 280 190, 620 310, 1020 250 C 1220 220, 1360 150, 1500 85"
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="2.2"
            strokeLinecap="round"
            className="animate-breeze-stroke"
          />
          <path
            d="M -40 315 C 320 295, 650 375, 1060 325 C 1240 302, 1380 230, 1510 175"
            fill="none"
            stroke="rgba(255,255,255,0.38)"
            strokeWidth="1.8"
            strokeLinecap="round"
            style={{ animationDelay: '-4s' }}
            className="animate-breeze-stroke"
          />

          {/* Graceful distant birds gliding across left and right sky */}
          <g className="animate-bird-glide" stroke="rgba(255,255,255,0.8)" strokeWidth="1.8" fill="none" strokeLinecap="round">
            <path d="M 960 108 Q 966 101, 973 108 Q 980 101, 986 108" />
            <path d="M 998 124 Q 1003 119, 1009 124 Q 1015 119, 1020 124" />
            <path d="M 940 132 Q 944 128, 949 132 Q 954 128, 958 132" />
          </g>
          <g
            style={{ animationDelay: '-7s' }}
            className="animate-bird-glide"
            stroke="rgba(255,255,255,0.68)"
            strokeWidth="1.6"
            fill="none"
            strokeLinecap="round"
          >
            <path d="M 220 138 Q 226 132, 232 138 Q 238 132, 244 138" />
            <path d="M 255 152 Q 260 147, 265 152 Q 270 147, 275 152" />
          </g>
        </svg>

        {/* Sunlit drifting sky motes above the tree canopies */}
        {SKY_MOTES.map((mote, i) => (
          <span
            key={i}
            style={{
              left: mote.left,
              bottom: mote.bottom,
              animationDelay: mote.delay,
              animationDuration: mote.duration,
            }}
            className={`animate-mote-rise absolute rounded-full bg-white/85 shadow-[0_0_10px_rgba(255,255,255,0.9)] ${mote.size}`}
          />
        ))}
      </div>

      {/* Centered Editorial Copy & Crisp White Pill CTAs Matching Reference */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-8 text-center">
        <h1
          style={{ animationDelay: '40ms' }}
          className="animate-hero-enter text-[clamp(2.6rem,5.4vw,4.35rem)] font-medium leading-[1.06] tracking-[-0.03em] text-white [text-shadow:0_2px_18px_rgba(18,72,158,0.2)]"
        >
          Scale your ventures
          <br />
          with governed AI.
        </h1>

        <p
          style={{ animationDelay: '130ms' }}
          className="animate-hero-enter mt-4 max-w-lg mx-auto text-[15px] sm:text-[17px] leading-[1.55] text-white/95 [text-shadow:0_1px_10px_rgba(18,72,158,0.18)]"
        >
          AI that understands your operations, keeps venture workflows moving,
          <br className="hidden sm:inline" /> and enforces your guardrails across every system.
        </p>

        {/* Two Crisp White Pill CTAs */}
        <div
          style={{ animationDelay: '220ms' }}
          className="animate-hero-enter mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <button
            type="button"
            disabled={signingIn}
            onClick={onGoogleSignInOrDashboard}
            className="h-11 sm:h-12 px-6 rounded-full bg-white hover:bg-white/95 hover:-translate-y-0.5 active:translate-y-0 text-[#141414] text-[14px] sm:text-[14.5px] font-medium shadow-[0_12px_28px_rgba(15,52,115,0.2)] inline-flex items-center justify-center gap-2.5 transition-all cursor-pointer whitespace-nowrap disabled:opacity-65"
          >
            <GoogleGIcon />
            <span>
              {signingIn
                ? 'Signing in...'
                : isSignedIn
                  ? 'Open dashboard'
                  : 'Continue with Google'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenGetInTouch()}
            className="group h-11 sm:h-12 px-6 rounded-full bg-white hover:bg-white/95 hover:-translate-y-0.5 active:translate-y-0 text-[#141414] text-[14px] sm:text-[14.5px] font-medium shadow-[0_12px_28px_rgba(15,52,115,0.2)] inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap"
          >
            <span>{isSignedIn && userEmail ? 'Request setup' : 'Get in touch'}</span>
            <ChevronRight className="w-4 h-4 text-[#525252] transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Clean Work Email Onboarding Toggle */}
        {!showEmailForm ? (
          <div style={{ animationDelay: '300ms' }} className="animate-hero-enter mt-4">
            <button
              type="button"
              onClick={() => setShowEmailForm(true)}
              className="text-[12.5px] font-medium text-white/85 hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
            >
              Or onboard with your work email
            </button>
          </div>
        ) : (
          <div className="mt-5 max-w-md mx-auto">
            <form
              onSubmit={handleContinueSubmit}
              className="flex items-center gap-2 p-1.5 rounded-full bg-white/95 backdrop-blur-md shadow-[0_16px_36px_rgba(15,52,115,0.24)]"
            >
              <input
                type="email"
                value={workEmail}
                onChange={(e) => {
                  setWorkEmail(e.target.value);
                  if (emailError) setEmailError(null);
                }}
                placeholder="name@company.com"
                aria-label="Work email address"
                className="flex-1 bg-transparent pl-4 pr-2 py-2 text-[14px] text-[#141414] placeholder:text-[#737373] focus:outline-none"
              />
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-[#141414] hover:bg-[#262626] text-white text-[13.5px] font-medium whitespace-nowrap cursor-pointer"
              >
                Continue
              </button>
            </form>
            {emailError && (
              <p role="alert" className="mt-2 text-[12px] text-white font-medium">
                {emailError}
              </p>
            )}
            <p className="mt-2 text-[11.5px] text-white/85">
              By continuing you agree to our{' '}
              <a
                href="/terms-of-service"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenLegal('terms');
                }}
                className="underline hover:text-white"
              >
                Terms
              </a>{' '}
              &amp;{' '}
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenLegal('privacy');
                }}
                className="underline hover:text-white"
              >
                Privacy
              </a>
              .
            </p>
          </div>
        )}
      </div>

      {/* Breathing Sky & Arch Spacer */}
      <div className="h-[230px] sm:h-[300px] pointer-events-none" aria-hidden="true" />

      {/* Moving Official Brand Logos Marquee Panel tucked softly along the bottom edge */}
      <div className="relative z-10 bg-gradient-to-t from-[#081f1a]/55 via-[#0c2922]/22 to-transparent pt-7 pb-4 marquee-container">
        <div
          className="overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
          }}
        >
          <div className="flex items-center gap-12 sm:gap-16 w-max animate-brand-marquee px-6">
            {[...OFFICIAL_PARTNER_LOGOS, ...OFFICIAL_PARTNER_LOGOS].map((brand, idx) => (
              <a
                key={`${brand.id}-${idx}`}
                href="#connectors"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('connectors')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2.5 text-white/90 hover:text-white transition-all hover:scale-105 whitespace-nowrap shrink-0 [filter:drop-shadow(0_1px_4px_rgba(4,20,14,0.45))]"
                title={`${brand.name} connector`}
              >
                {brand.mark}
                <span className={`text-[15px] sm:text-[16px] ${brand.labelClass}`}>
                  {brand.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
