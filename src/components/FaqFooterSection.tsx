import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { BrandLogo } from './BrandMark';

export type LegalRoute = 'terms' | 'privacy' | 'cookies';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How fast can a team build?',
    answer:
      'Teams go from a plain-English description to a working internal app, agent, or workflow in minutes. Ready-made venture templates can be deployed immediately and customized as operations evolve.',
  },
  {
    question: 'What does Meridian cost?',
    answer:
      'Meridian offers transparent organization-wide licensing scaled to your active venture workspaces and builder seats, with built-in spend caps and zero per-connector surcharges.',
  },
  {
    question: 'Is what we build ready for production, and who runs it?',
    answer:
      'Yes. Every app, agent, and workflow runs on managed enterprise infrastructure with role-based permissions, approval gates, and live audit streaming—so venture teams ship fast while IT stays in control.',
  },
  {
    question: 'Where does our data live?',
    answer:
      'Your operational data remains inside your dedicated tenant boundary or private cloud VPC. Meridian connects directly to your existing systems of record and never trains external foundation models on your data.',
  },
  {
    question: 'Can we use Meridian in a regulated industry?',
    answer:
      'Yes. Meridian is engineered for regulated industries and venture holdings, supporting SAML SSO, granular PII masking guardrails, immutable audit logs, and configurable retention controls.',
  },
  {
    question: 'Who owns what our teams build?',
    answer:
      'Your organization retains full ownership of every application, workflow definition, data schema, and output created across your ventures.',
  },
];

interface FaqFooterSectionProps {
  onOpenLegal: (route: LegalRoute) => void;
  onOpenCommunity?: (sub: 'blog' | 'forum' | 'queries') => void;
}

export function FaqFooterSection({ onOpenLegal, onOpenCommunity }: FaqFooterSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div id="faq" className="bg-white text-[#141414]">
      {/* FAQ Accordion */}
      <section className="max-w-3xl mx-auto px-5 sm:px-8 pt-12 pb-20">
        <div className="border-t border-black/[0.08]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="border-b border-black/[0.08]">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer group focus-visible:outline-none"
                >
                  <span className="text-[17px] sm:text-[19px] font-normal tracking-[-0.01em] text-[#141414] group-hover:text-black transition-colors">
                    {item.question}
                  </span>
                  <span className="text-[#525252] group-hover:text-[#141414] transition-colors shrink-0">
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </span>
                </button>
                {isOpen && (
                  <div className="pb-6 pr-8 text-[15px] leading-[1.65] text-[#525252]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Quiet Footer Metadata + Links */}
      <footer className="relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 pt-6 pb-8">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 text-[13.5px] text-[#737373]">
            <div>
              <p>© 2026 Meridian.</p>
              <p className="mt-1">All rights reserved.</p>
            </div>

            <div className="flex flex-wrap sm:justify-end gap-8 sm:gap-12">
              {onOpenCommunity && (
                <div className="flex flex-col sm:items-end gap-2">
                  <span className="text-[12px] font-medium text-[#a3a3a3]">Community</span>
                  <a
                    href="/community/blog"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenCommunity('blog');
                    }}
                    className="hover:text-[#141414] transition-colors whitespace-nowrap"
                  >
                    Blog
                  </a>
                  <a
                    href="/community/forum"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenCommunity('forum');
                    }}
                    className="hover:text-[#141414] transition-colors whitespace-nowrap"
                  >
                    Forum
                  </a>
                  <a
                    href="/community/queries"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenCommunity('queries');
                    }}
                    className="hover:text-[#141414] transition-colors whitespace-nowrap"
                  >
                    Queries
                  </a>
                </div>
              )}

              <div className="flex flex-col sm:items-end gap-2">
                <span className="text-[12px] font-medium text-[#a3a3a3]">Legal</span>
                <a
                  href="/terms-of-service"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenLegal('terms');
                  }}
                  className="hover:text-[#141414] transition-colors whitespace-nowrap"
                >
                  Terms of service
                </a>
                <a
                  href="/privacy-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenLegal('privacy');
                  }}
                  className="hover:text-[#141414] transition-colors whitespace-nowrap"
                >
                  Privacy policy
                </a>
                <a
                  href="/cookies-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenLegal('cookies');
                  }}
                  className="hover:text-[#141414] transition-colors whitespace-nowrap"
                >
                  Cookies policy
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Network Globe Footer Graphic + Brand Wordmark matching Screenshot 1 */}
        <div className="relative h-44 sm:h-56 w-full overflow-hidden flex items-end justify-center select-none pointer-events-none">
          <svg
            viewBox="0 0 900 220"
            className="absolute inset-0 w-full h-full object-cover opacity-55"
            aria-hidden="true"
          >
            {/* Subtle curved wireframe mesh dome */}
            <ellipse
              cx="450"
              cy="320"
              rx="430"
              ry="290"
              fill="none"
              stroke="#d4d4d8"
              strokeWidth="1"
            />
            <ellipse
              cx="450"
              cy="320"
              rx="350"
              ry="245"
              fill="none"
              stroke="#e4e4e7"
              strokeWidth="1"
            />
            <ellipse
              cx="450"
              cy="320"
              rx="250"
              ry="195"
              fill="none"
              stroke="#e4e4e7"
              strokeWidth="1"
            />
            <ellipse
              cx="450"
              cy="320"
              rx="140"
              ry="150"
              fill="none"
              stroke="#e4e4e7"
              strokeWidth="1"
            />
            {/* Cross network chords */}
            <path
              d="M70 210 Q450 30 830 210"
              fill="none"
              stroke="#e4e4e7"
              strokeWidth="1"
            />
            <path
              d="M140 215 Q450 75 760 215"
              fill="none"
              stroke="#e4e4e7"
              strokeWidth="1"
            />
            <path
              d="M220 220 Q450 120 680 220"
              fill="none"
              stroke="#e4e4e7"
              strokeWidth="1"
            />
            {/* Delicate connector node squares around the globe */}
            {[
              [175, 165],
              [255, 118],
              [345, 86],
              [450, 74],
              [555, 88],
              [650, 122],
              [725, 168],
              [290, 172],
              [605, 174],
            ].map(([cx, cy], i) => (
              <g key={i} transform={`translate(${cx - 10}, ${cy - 10})`}>
                <rect
                  width="20"
                  height="20"
                  rx="5"
                  fill="#ffffff"
                  stroke="#e4e4e7"
                  strokeWidth="1"
                />
                <circle cx="10" cy="10" r="3" fill="#cbd5e1" />
              </g>
            ))}
          </svg>

          <div className="relative z-10 pb-3 sm:pb-4">
            <BrandLogo
              markClassName="w-11 h-11 sm:w-14 sm:h-14 text-[#d4d4d8]"
              textClassName="text-[44px] sm:text-[62px] font-semibold tracking-[-0.03em] text-[#d4d4d8] leading-none"
            />
          </div>
        </div>
      </footer>
    </div>
  );
}
