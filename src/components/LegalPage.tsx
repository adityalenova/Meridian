import { ArrowLeft } from 'lucide-react';
import type { LegalRoute } from './FaqFooterSection';

interface LegalPageProps {
  route: LegalRoute;
  onNavigateHome: () => void;
  onSwitchLegal: (route: LegalRoute) => void;
}

interface LegalDocument {
  title: string;
  updated: string;
  summary: string;
  sections: { heading: string; body: string[] }[];
}

const LEGAL_DOCUMENTS: Record<LegalRoute, LegalDocument> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Effective December 4, 2026',
    summary:
      'Meridian respects the confidentiality of every organization, venture workspace, and individual user operating on our platform. This policy describes how we collect, process, and safeguard information.',
    sections: [
      {
        heading: '1. Information We Collect',
        body: [
          'Account and Organization Details: When you request access or configure a Meridian workspace for your ventures, we collect your name, work email address, organization name, and role assignments.',
          'Operational and Audit Metadata: To power governance controls, audit trails, and policy enforcement, Meridian records action logs (actor, timestamp, connector event, and policy rule triggered) inside your tenant boundary.',
          'Connector Credentials: OAuth tokens and scoped API credentials used to integrate Slack, Gmail, Google Drive, GitHub, or internal systems are encrypted at rest and never exposed in client logs.',
        ],
      },
      {
        heading: '2. How We Use Information',
        body: [
          'We process operational data solely to execute the apps, agents, and workflows configured by your authorized team members, enforce your security guardrails, and maintain service reliability.',
          'Meridian does not sell customer data, and we never use proprietary venture data or connected workspace content to train public or third-party foundation models.',
        ],
      },
      {
        heading: '3. Data Residency, Isolation & Retention',
        body: [
          'Each organization and venture subsidiary operates within an isolated tenant boundary. Enterprise deployments may configure private VPC hosting and custom retention windows.',
          'You may request export or deletion of workspace records at any time through your organization administrator or by contacting privacy@meridianventures.dev.',
        ],
      },
      {
        heading: '4. Security & Guardrails',
        body: [
          'Meridian enforces TLS 1.3 in transit, AES-256 encryption at rest, role-based access control (RBAC), and configurable PII redaction filters prior to external message dispatch.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'Effective December 4, 2026',
    summary:
      'These Terms of Service govern access to and use of the Meridian platform, connectors, agents, workflows, and administrative tools provided for organization ventures.',
    sections: [
      {
        heading: '1. Scope & Organization Accounts',
        body: [
          'By provisioning a Meridian workspace on behalf of an organization or venture portfolio, you represent that you have authority to bind that entity to these Terms.',
          'Organization administrators control member roles, connector authorizations, spend limits, and approval gates across all associated ventures.',
        ],
      },
      {
        heading: '2. Ownership of Customer Artifacts',
        body: [
          'Your organization retains 100% ownership and intellectual property rights over all applications, workflow definitions, prompts, schemas, and outputs generated within your Meridian workspace.',
          'Meridian retains ownership solely of the underlying platform software, core connector SDKs, and runtime infrastructure.',
        ],
      },
      {
        heading: '3. Acceptable Use & Policy Compliance',
        body: [
          'Customers are responsible for ensuring that automated agents and external connector actions comply with applicable laws, vendor terms, and internal governance policies.',
          'You may not attempt to bypass tenant isolation, probe infrastructure security without written authorization, or transmit malicious payloads through platform connectors.',
        ],
      },
      {
        heading: '4. Availability, Warranties & Liability',
        body: [
          'Meridian provides enterprise SLA uptime commitments under written order forms. Except as expressly stated in a signed enterprise agreement, the service is provided on an "as-is" and "as-available" basis.',
        ],
      },
    ],
  },
  cookies: {
    title: 'Cookies Policy',
    updated: 'Effective December 4, 2026',
    summary:
      'This Cookies Policy explains how Meridian uses cookies, local storage, and similar browser technologies to keep workspaces secure, responsive, and reliable.',
    sections: [
      {
        heading: '1. Strictly Necessary Cookies',
        body: [
          'Essential cookies maintain authenticated sessions, CSRF protection tokens, SAML SSO state, and tenant routing preferences. These cannot be disabled without breaking core workspace sign-in.',
        ],
      },
      {
        heading: '2. Preference & Interface State',
        body: [
          'We store lightweight UI preferences—such as your selected governance filter tabs and cookie notice acknowledgment—in local browser storage so the interface stays consistent across visits.',
        ],
      },
      {
        heading: '3. Performance & Diagnostic Telemetry',
        body: [
          'Meridian measures aggregate page load latency and runtime error rates to diagnose regressions. We do not deploy third-party advertising trackers or cross-site behavioral profiling cookies.',
        ],
      },
      {
        heading: '4. Managing Cookie Preferences',
        body: [
          'You can clear or restrict cookies at any time via your browser privacy settings. For questions regarding enterprise privacy controls, write to privacy@meridianventures.dev.',
        ],
      },
    ],
  },
};

export function LegalPage({ route, onNavigateHome, onSwitchLegal }: LegalPageProps) {
  const doc = LEGAL_DOCUMENTS[route];

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-white text-[#141414] py-14 sm:py-20 px-5 sm:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-black/[0.08]">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#525252] hover:text-[#141414] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Meridian</span>
          </button>

          <div className="flex items-center gap-5 text-[13.5px]">
            {(
              [
                { id: 'terms', label: 'Terms of service' },
                { id: 'privacy', label: 'Privacy policy' },
                { id: 'cookies', label: 'Cookies policy' },
              ] as { id: LegalRoute; label: string }[]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSwitchLegal(item.id)}
                className={`cursor-pointer transition-colors whitespace-nowrap ${
                  route === item.id
                    ? 'font-semibold text-[#141414] underline underline-offset-4'
                    : 'text-[#737373] hover:text-[#141414]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <header className="mt-10">
          <div className="text-[13px] text-[#737373]">{doc.updated}</div>
          <h1 className="mt-2 text-[clamp(2rem,4vw,2.75rem)] font-medium tracking-[-0.02em] text-[#141414]">
            {doc.title}
          </h1>
          <p className="mt-4 text-[16px] leading-[1.65] text-[#404040]">{doc.summary}</p>
        </header>

        <div className="mt-12 space-y-10">
          {doc.sections.map((section) => (
            <section
              key={section.heading}
              className="pt-8 border-t border-black/[0.07] space-y-3"
            >
              <h2 className="text-[19px] font-semibold tracking-tight text-[#141414]">
                {section.heading}
              </h2>
              {section.body.map((paragraph, idx) => (
                <p key={idx} className="text-[15.5px] leading-[1.7] text-[#404040]">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <footer className="mt-16 pt-8 border-t border-black/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13.5px] text-[#737373]">
          <span>© 2026 Meridian. All rights reserved.</span>
          <button
            type="button"
            onClick={onNavigateHome}
            className="text-left sm:text-right font-medium text-[#141414] hover:underline cursor-pointer"
          >
            Return to overview
          </button>
        </footer>
      </div>
    </main>
  );
}
