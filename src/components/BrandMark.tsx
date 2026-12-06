import { useId, type SVGProps } from 'react';

export function MeridianMark({ className = 'w-7 h-6', ...props }: SVGProps<SVGSVGElement>) {
  const uid = useId().replace(/:/g, '');
  const maskId = `meridian-cloud-mask-${uid}`;
  const clipId = `meridian-cloud-clip-${uid}`;
  const shadeId = `meridian-cloud-shade-${uid}`;

  return (
    <svg
      viewBox="0 0 36 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <defs>
        <mask id={maskId}>
          {/* 5-lobe asymmetric fluffy cloud silhouette matching reference */}
          <circle cx="17.1" cy="10.7" r="6.7" fill="#ffffff" />
          <circle cx="25.3" cy="14.2" r="5.5" fill="#ffffff" />
          <circle cx="22.1" cy="20.9" r="4.8" fill="#ffffff" />
          <circle cx="14.0" cy="21.0" r="5.3" fill="#ffffff" />
          <circle cx="9.6" cy="15.7" r="5.4" fill="#ffffff" />
          <circle cx="17.8" cy="16.4" r="6.8" fill="#ffffff" />

          {/* Crisp vertical pill cutouts centered in the cloud */}
          <rect x="13.8" y="12.6" width="2.75" height="5.6" rx="1.375" fill="#000000" />
          <rect x="19.1" y="12.6" width="2.75" height="5.6" rx="1.375" fill="#000000" />
        </mask>

        <clipPath id={clipId}>
          <rect x="0" y="0" width="36" height="32" />
        </clipPath>

        <linearGradient id={shadeId} x1="8" y1="5" x2="27" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="55%" stopColor="#ffffff" stopOpacity="0.02" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0.16" />
        </linearGradient>
      </defs>

      <g mask={`url(#${maskId})`} clipPath={`url(#${clipId})`}>
        <rect x="0" y="0" width="36" height="32" fill="currentColor" />
        <rect x="0" y="0" width="36" height="32" fill={`url(#${shadeId})`} />
      </g>
    </svg>
  );
}

export function BrandLogo({
  className = '',
  markClassName = 'w-7 h-6',
  textClassName = 'text-[21px] font-semibold tracking-[-0.03em]',
}: {
  className?: string;
  markClassName?: string;
  textClassName?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${className}`}>
      <MeridianMark className={markClassName} />
      <span className={textClassName} style={{ fontFamily: 'var(--font-display)' }}>
        meridian
      </span>
    </span>
  );
}

export function SlackIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M5.04 15.15a2.1 2.1 0 1 1-2.1-2.1h2.1v2.1zm1.06 0a2.1 2.1 0 0 1 4.2 0v5.25a2.1 2.1 0 0 1-4.2 0v-5.25z" fill="#E01E5A" />
      <path d="M8.2 5.04a2.1 2.1 0 1 1 2.1-2.1v2.1H8.2zm0 1.06a2.1 2.1 0 0 1 0 4.2H2.95a2.1 2.1 0 0 1 0-4.2H8.2z" fill="#36C5F0" />
      <path d="M18.31 8.2a2.1 2.1 0 1 1 2.1 2.1h-2.1V8.2zm-1.06 0a2.1 2.1 0 0 1-4.2 0V2.95a2.1 2.1 0 0 1 4.2 0V8.2z" fill="#2EB67D" />
      <path d="M15.15 18.31a2.1 2.1 0 1 1-2.1 2.1v-2.1h2.1zm0-1.06a2.1 2.1 0 0 1 0-4.2h5.25a2.1 2.1 0 0 1 0 4.2h-5.25z" fill="#ECB22E" />
    </svg>
  );
}

export function GmailIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M20 4H4C2.9 4 2 4.9 2 6v12c0 1.1.9 2 2 2h2V9.8l6 4.5 6-4.5V20h2c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2z" fill="#EA4335" />
      <path d="M2 6v12c0 1.1.9 2 2 2h2V9.8L2 6.8V6z" fill="#4285F4" />
      <path d="M22 6v12c0 1.1-.9 2-2 2h-2V9.8l4-3V6z" fill="#34A853" />
      <path d="M12 14.3L6 9.8V6l6 4.5L18 6v3.8l-6 4.5z" fill="#FBBC05" />
    </svg>
  );
}

export function DriveIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M8.5 3.5h7l6 10.5h-7L8.5 3.5z" fill="#FFBA00" />
      <path d="M15.5 3.5l-7 12.2L5 20.5 2 15.2 8.5 3.5h7z" fill="#0066DA" />
      <path d="M8.5 15.7h13L18.5 20.5H5l3.5-4.8z" fill="#00AC47" />
    </svg>
  );
}

export function SheetsIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="4" y="2" width="16" height="20" rx="2" fill="#0F9D58" />
      <rect x="7" y="8" width="10" height="9" rx="1" fill="#FFFFFF" fillOpacity="0.92" />
      <path d="M12 8v9M7 12.5h10" stroke="#0F9D58" strokeWidth="1.4" />
    </svg>
  );
}

export function AsanaIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="7" r="3.4" fill="#F06A6A" />
      <circle cx="6.5" cy="16.2" r="3.4" fill="#F06A6A" />
      <circle cx="17.5" cy="16.2" r="3.4" fill="#F06A6A" />
    </svg>
  );
}

export function GitHubIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#181717" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.55-1.13-4.55-5.05 0-1.12.39-2.03 1.03-2.74-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.5.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.71 1.03 1.62 1.03 2.74 0 3.93-2.34 4.79-4.57 5.04.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2z"
      />
    </svg>
  );
}

export function NotionIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" fill="#FFFFFF" stroke="#191919" strokeWidth="1.6" />
      <path d="M8 16.5V7.5h1.8l4.4 6V7.5H16v9h-1.8l-4.4-6v6H8z" fill="#191919" />
    </svg>
  );
}

export function HubSpotIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="15" cy="12" r="4" stroke="#FF7A59" strokeWidth="2.2" fill="none" />
      <circle cx="15" cy="5.5" r="1.5" fill="#FF7A59" />
      <circle cx="8" cy="15.5" r="2" fill="#FF7A59" />
      <path d="M15 7v1.2M11.6 14l-2 1.1" stroke="#FF7A59" strokeWidth="2" />
    </svg>
  );
}

export function DropboxIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#0061FF" aria-hidden="true">
      <path d="M7 4L2 7.2 7 10.4 12 7.2 7 4zm10 0l-5 3.2 5 3.2 5-3.2L17 4zM2 13.6L7 16.8l5-3.2-5-3.2-5 3.2zm15-3.2l-5 3.2 5 3.2 5-3.2-5-3.2zM7 18.2l5 3.2 5-3.2-5-3.2-5 3.2z" />
    </svg>
  );
}

export function TeamsIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="4" y="7" width="12" height="12" rx="2.2" fill="#505AC9" />
      <circle cx="16.5" cy="6.5" r="2.2" fill="#7B83EB" />
      <path d="M7.5 11h5M10 11v5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function SnowflakeIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} stroke="#29B5E8" strokeWidth="2" strokeLinecap="round" fill="none" aria-hidden="true">
      <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" />
      <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" />
    </svg>
  );
}

export function ZendeskIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#03363D" aria-hidden="true">
      <path d="M11 6v12L4 18l7-12zm2 12V6l7 0-7 12z" />
    </svg>
  );
}

export function StripeIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#635BFF" />
      <path d="M12.2 10.6c-1.1-.4-1.6-.7-1.6-1.2 0-.5.5-.8 1.2-.8.9 0 1.8.3 2.5.7l.4-2c-.7-.3-1.6-.6-2.9-.6-2 0-3.4 1.1-3.4 2.8 0 1.8 1.4 2.4 2.8 2.9 1.1.4 1.5.7 1.5 1.3 0 .6-.5.9-1.4.9-1 0-2-.4-2.8-.9l-.4 2c.8.5 2 .8 3.2.8 2.2 0 3.6-1 3.6-2.9 0-1.7-1.2-2.4-2.7-3z" fill="#FFFFFF" />
    </svg>
  );
}

export function SharePointIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="14.5" cy="9" r="5" fill="#036C70" />
      <circle cx="15.5" cy="15.5" r="4" fill="#1A9BA1" />
      <rect x="4" y="8" width="9" height="9" rx="2" fill="#038387" />
      <path d="M7.2 14.3c.3.2.8.3 1.3.3.7 0 1.1-.3 1.1-.7 0-.4-.3-.6-1-.9-.9-.3-1.4-.7-1.4-1.4 0-.8.7-1.4 1.7-1.4.5 0 .9.1 1.2.3l-.2.8c-.2-.1-.6-.2-1-.2-.6 0-.9.3-.9.6 0 .4.3.6 1 .8.9.3 1.4.8 1.4 1.5 0 .9-.7 1.5-1.9 1.5-.6 0-1.1-.1-1.5-.4l.2-.8z" fill="#FFFFFF" />
    </svg>
  );
}

export function ConfluenceIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M3.5 14.8c-.4.6-.8 1.3-1 1.7-.2.4 0 .9.4 1.1l4.2 2.4c.4.2.9.1 1.1-.3.3-.5.7-1.2 1.2-1.8 1.4-1.8 2.9-1.5 5.4-.3l3.9 1.8c.4.2.9 0 1.1-.4l1.7-4c.2-.4 0-.9-.4-1.1-1.2-.6-3.6-1.7-5-2.3-4.7-2.2-8.7-1.7-12.6 3.2z" fill="#0052CC" />
      <path d="M20.5 9.2c.4-.6.8-1.3 1-1.7.2-.4 0-.9-.4-1.1L16.9 4c-.4-.2-.9-.1-1.1.3-.3.5-.7 1.2-1.2 1.8-1.4 1.8-2.9 1.5-5.4.3L5.3 4.6c-.4-.2-.9 0-1.1.4l-1.7 4c-.2.4 0 .9.4 1.1 1.2.6 3.6 1.7 5 2.3 4.7 2.2 8.7 1.7 12.6-3.2z" fill="#2684FF" />
    </svg>
  );
}

export function LinearIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="#5E6AD2" />
      <path d="M4.6 13.7l5.7 5.7M3.8 10.7l9.5 9.5M4.4 7.7l11.9 11.9" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function AnthropicIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M13.8 5h2.7l4.8 14h-2.7l-1.1-3.3h-4.6l-1.1 3.3H9.1L13.8 5zm-.1 8.5h3l-1.5-4.6-1.5 4.6zM7.1 5h2.5L4.8 19H2.3L7.1 5z" fill="#191919" />
    </svg>
  );
}

