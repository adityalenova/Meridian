import type { SVGProps } from 'react';

export function McpIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M3.5 14.5 10.6 7.4a3.2 3.2 0 0 1 4.5 4.5L9.8 17.2" />
      <path d="M8.8 18.2 15.9 11.1a3.2 3.2 0 0 1 4.5 4.5l-5.6 5.6" />
      <path d="M12.2 19.6 14.6 22" />
    </svg>
  );
}

export function OpenAIIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true" {...props}>
      <path d="M12 3.2c1.8 0 3.4 1 4.2 2.6a4.7 4.7 0 0 1 4.6 4.7c0 1.4-.6 2.7-1.6 3.6a4.7 4.7 0 0 1-2.6 6.4 4.7 4.7 0 0 1-4.6.4 4.7 4.7 0 0 1-4.6-.4 4.7 4.7 0 0 1-2.6-6.4A4.7 4.7 0 0 1 3.2 10.5a4.7 4.7 0 0 1 4.6-4.7A4.7 4.7 0 0 1 12 3.2Z" />
      <path d="M12 8.2v7.6M8.7 10.1l6.6 3.8M15.3 10.1l-6.6 3.8" strokeLinecap="round" />
    </svg>
  );
}

export function ClaudeIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M12 2.5v5.2M12 16.3v5.2M2.5 12h5.2M16.3 12h5.2M5.3 5.3l3.7 3.7M15 15l3.7 3.7M18.7 5.3L15 9M9 15l-3.7 3.7"
        stroke="#D97757"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2.1" fill="#D97757" />
    </svg>
  );
}

export function GeminiIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <defs>
        <linearGradient id="geminiSparkGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="55%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>
      <path
        d="M12 2.5c.8 5.2 4.3 8.7 9.5 9.5-5.2.8-8.7 4.3-9.5 9.5-.8-5.2-4.3-8.7-9.5-9.5 5.2-.8 8.7-4.3 9.5-9.5Z"
        fill="url(#geminiSparkGrad)"
      />
    </svg>
  );
}

export function PerplexityIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#22B8CF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" {...props}>
      <path d="M12 3v18M5.5 7.5 12 12l6.5-4.5M5.5 7.5v7L12 19l6.5-4.5v-7M8.5 5.5 12 8l3.5-2.5" />
    </svg>
  );
}

export function CursorIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M12 2.5 20.5 7.4v9.2L12 21.5 3.5 16.6V7.4L12 2.5Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 2.5v19M20.5 7.4 12 12 3.5 7.4" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.4" />
      <path d="M12 12 18 15.5 12 19V12Z" fill="currentColor" />
    </svg>
  );
}

export function MistralIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="4" y="5" width="3.5" height="3.5" fill="#F59E0B" />
      <rect x="16.5" y="5" width="3.5" height="3.5" fill="#F59E0B" />
      <rect x="4" y="8.5" width="7" height="3.5" fill="#F97316" />
      <rect x="13" y="8.5" width="7" height="3.5" fill="#F97316" />
      <rect x="4" y="12" width="16" height="3.5" fill="#EF4444" />
      <rect x="4" y="15.5" width="3.5" height="3.5" fill="#DC2626" />
      <rect x="10.25" y="15.5" width="3.5" height="3.5" fill="#DC2626" />
      <rect x="16.5" y="15.5" width="3.5" height="3.5" fill="#DC2626" />
    </svg>
  );
}

export function HuggingFaceIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="8.5" fill="#FACC15" fillOpacity="0.92" />
      <circle cx="9.2" cy="10.5" r="1.1" fill="#18181B" />
      <circle cx="14.8" cy="10.5" r="1.1" fill="#18181B" />
      <path d="M8.8 14.2c1 1.4 2.1 2 3.2 2s2.2-.6 3.2-2" stroke="#18181B" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function CohereIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M4.5 11.5c0-3.3 2.7-6 6-6h3.5c2.2 0 4 1.8 4 4s-1.8 4-4 4H9.5c-2.8 0-5-1-5-2Z" fill="#34D399" />
      <circle cx="16.2" cy="16.5" r="2.8" fill="#60A5FA" />
      <circle cx="8.5" cy="16.5" r="2.4" fill="#F472B6" />
    </svg>
  );
}

export function GrokIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" className={className} aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="8" />
      <path d="M7.5 16.5 17 7M13.5 12h4.2" />
    </svg>
  );
}

export function RunwayIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="3.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8.5 16V8h4.2c1.6 0 2.8 1 2.8 2.5 0 1.2-.8 2.1-2 2.4L16 16h-2.1l-2.1-2.9H10.4V16H8.5Z" fill="currentColor" />
    </svg>
  );
}

export function ElevenLabsIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="7.5" y="5" width="3" height="14" rx="1" fill="currentColor" />
      <rect x="13.5" y="5" width="3" height="14" rx="1" fill="currentColor" />
    </svg>
  );
}

export function MidjourneyIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" {...props}>
      <path d="M4 17c3.5-4.5 5-8.5 5.5-12 2.2 3.2 3.2 7 3.2 11.5M12.5 16c2-3.5 3.3-6.5 4-9.5 1.8 2.8 2.6 5.8 2.6 9.5M3 19.5c5.5-1.2 12-1.2 18 0" />
    </svg>
  );
}
