import { useEffect, useState } from 'react';
import { Eye, ShieldCheck, SlidersHorizontal, Ban, CheckCircle2 } from 'lucide-react';

type GovernanceTab = 'audit' | 'control' | 'guardrails';
type AuditFilter = 'All' | 'Admin' | 'In app' | 'Chat';

interface AuditRow {
  initials: string;
  actor: string;
  action: string;
  source: 'Admin' | 'In app' | 'Chat';
  avatarBg: string;
}

const AUDIT_ROWS: AuditRow[] = [
  {
    initials: 'MH',
    actor: 'Max',
    action: 'Published Sales Leaderboard to Venture Ops',
    source: 'Admin',
    avatarBg: 'bg-[#e7ecd9] text-[#4b5c2b]',
  },
  {
    initials: 'AE',
    actor: 'Amelia',
    action: 'Changed Oliver’s role to Builder',
    source: 'Admin',
    avatarBg: 'bg-[#dde5f0] text-[#324a6d]',
  },
  {
    initials: 'MH',
    actor: 'Max',
    action: 'Shared North Impact with 6 portfolio leads',
    source: 'Admin',
    avatarBg: 'bg-[#e7ecd9] text-[#4b5c2b]',
  },
  {
    initials: 'AE',
    actor: 'Amelia',
    action: 'Set a $2,000 limit for Marketing spend',
    source: 'Admin',
    avatarBg: 'bg-[#dde5f0] text-[#324a6d]',
  },
  {
    initials: 'OL',
    actor: 'Oliver',
    action: 'Restricted Slack export for External Sales',
    source: 'Admin',
    avatarBg: 'bg-[#f4e4d6] text-[#7a4b26]',
  },
  {
    initials: 'SR',
    actor: 'Sana',
    action: 'Approved PO 219 via Stock Reorder App',
    source: 'In app',
    avatarBg: 'bg-[#e5e0f4] text-[#4a3a7a]',
  },
  {
    initials: 'RK',
    actor: 'Rohan',
    action: 'Queried Q4 unit economics ledger in thread',
    source: 'Chat',
    avatarBg: 'bg-[#d9ece8] text-[#225951]',
  },
];

const TAB_CONFIG: { id: GovernanceTab; label: string; icon: typeof Eye }[] = [
  { id: 'audit', label: 'See everything', icon: Eye },
  { id: 'control', label: 'Control everything', icon: SlidersHorizontal },
  { id: 'guardrails', label: 'Secure by design', icon: ShieldCheck },
];

export function GovernanceSection() {
  const [activeTab, setActiveTab] = useState<GovernanceTab>('audit');
  const [auditFilter, setAuditFilter] = useState<AuditFilter>('Admin');
  const [maskPii, setMaskPii] = useState(true);
  const [blockExternalEmail, setBlockExternalEmail] = useState(false);
  const [approvalGate, setApprovalGate] = useState(true);
  const [spendCapEnabled, setSpendCapEnabled] = useState(true);
  const [ssoEnforced, setSsoEnforced] = useState(true);

  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const order: GovernanceTab[] = ['audit', 'control', 'guardrails'];
    const timer = window.setInterval(() => {
      setActiveTab((prev) => {
        const nextIndex = (order.indexOf(prev) + 1) % order.length;
        return order[nextIndex];
      });
    }, 9500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const visibleAuditRows =
    auditFilter === 'All'
      ? AUDIT_ROWS.slice(0, 5)
      : AUDIT_ROWS.filter((row) => row.source === auditFilter).slice(0, 5);

  const activeIndex = TAB_CONFIG.findIndex((item) => item.id === activeTab);

  return (
    <section
      id="governance"
      className="bg-[#050505] text-white pt-20 sm:pt-28 pb-16 sm:pb-24 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <h2 className="text-center text-[clamp(1.9rem,4vw,3.15rem)] font-medium leading-[1.12] tracking-[-0.02em] text-white">
          All under your control
        </h2>

        {/* 3 interactive governance tabs matching screenshots 5 & 6 */}
        <div className="mt-10 sm:mt-12 grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto">
          {TAB_CONFIG.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className="group text-left flex flex-col justify-between gap-3 cursor-pointer focus-visible:outline-none"
              >
                <div>
                  <Icon
                    className={`w-4 h-4 mb-2.5 transition-colors ${
                      isActive ? 'text-white' : 'text-neutral-500 group-hover:text-neutral-300'
                    }`}
                  />
                  <div
                    className={`text-[14px] sm:text-[16px] font-medium leading-snug transition-colors ${
                      isActive ? 'text-white' : 'text-neutral-500 group-hover:text-neutral-300'
                    }`}
                  >
                    {tab.label}
                  </div>
                </div>
                <div className="h-[2px] w-full rounded-full bg-white/15 overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-white transition-all duration-500 ${
                      isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Horizontal Showcase Viewport */}
      <div
        className="mt-10 sm:mt-14 w-full overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="max-w-[1000px] mx-auto px-4 sm:px-8">
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {/* Card 1: Audit trail */}
            <div className="w-full shrink-0 px-1 sm:px-4">
              <div
                className="relative rounded-2xl overflow-hidden fabric-weave px-5 sm:px-10 pt-10 sm:pt-12 pb-0 border border-white/10"
                style={{
                  backgroundColor: '#36587b',
                  backgroundImage:
                    'radial-gradient(ellipse 80% 70% at 30% 25%, rgba(92,138,184,0.65) 0%, rgba(35,62,92,0.85) 100%)',
                }}
              >
                <div className="text-center max-w-md mx-auto mb-8">
                  <h3 className="text-[24px] sm:text-[28px] font-medium tracking-tight text-white">
                    Audit trail
                  </h3>
                  <p className="mt-2.5 text-[14px] sm:text-[15px] leading-relaxed text-white/85">
                    Every action by every actor, across chat, admin, connectors and inside published apps.
                  </p>
                </div>

                {/* Inner Window: Meridian admin */}
                <div className="max-w-xl mx-auto rounded-t-2xl bg-[#f7f7f8] text-[#141414] border border-white/40 shadow-[0_-10px_40px_rgba(0,0,0,0.28)] overflow-hidden">
                  <div className="h-9 px-4 bg-[#ebebee] border-b border-black/[0.06] flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e]" />
                    </div>
                    <span className="text-[11px] font-medium text-[#525252]">Meridian admin</span>
                    <div className="w-10" />
                  </div>

                  <div className="p-4 sm:p-5 bg-white">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-[10.5px] text-[#737373]">Governance</div>
                        <div className="text-[16px] font-semibold text-[#141414]">Audit log</div>
                      </div>
                      <div className="flex items-center gap-2 text-[10.5px] text-[#525252]">
                        <span className="inline-flex items-center gap-1 rounded-full border border-black/[0.08] px-2 py-0.5 bg-[#fafafa]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#525252]" />
                          Live
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 px-2 py-0.5 bg-emerald-50 text-emerald-800">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                          Streaming to Splunk
                        </span>
                      </div>
                    </div>

                    {/* Interactive Filter Tabs */}
                    <div className="mt-3 flex items-center gap-1.5">
                      {(['All', 'Admin', 'In app', 'Chat'] as AuditFilter[]).map((filter) => (
                        <button
                          key={filter}
                          type="button"
                          onClick={() => setAuditFilter(filter)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            auditFilter === filter
                              ? 'bg-[#141414] text-white'
                              : 'bg-[#f4f4f5] text-[#525252] hover:bg-[#e4e4e7]'
                          }`}
                        >
                          {filter}
                        </button>
                      ))}
                    </div>

                    {/* Audit Table */}
                    <div className="mt-3.5">
                      <div className="grid grid-cols-[90px_1fr_64px] text-[10.5px] font-medium text-[#737373] pb-1.5 border-b border-black/[0.06]">
                        <span>Actor</span>
                        <span>Action</span>
                        <span className="text-right">Source</span>
                      </div>
                      <div className="divide-y divide-black/[0.05]">
                        {visibleAuditRows.map((row, idx) => (
                          <div
                            key={`${row.actor}-${idx}`}
                            className="grid grid-cols-[90px_1fr_64px] items-center py-2.5 text-[11.5px] gap-2"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span
                                className={`w-6 h-6 rounded-full text-[9.5px] font-semibold flex items-center justify-center shrink-0 ${row.avatarBg}`}
                              >
                                {row.initials}
                              </span>
                              <span className="font-medium text-[#141414] truncate">
                                {row.actor}
                              </span>
                            </div>
                            <span className="text-[#404040] truncate">{row.action}</span>
                            <div className="flex justify-end">
                              <span className="text-[10px] font-medium text-[#525252] border border-black/[0.08] rounded-md px-1.5 py-0.5 bg-[#fafafa] whitespace-nowrap">
                                {row.source}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Control everything (Access & Limits) */}
            <div className="w-full shrink-0 px-1 sm:px-4">
              <div
                className="relative rounded-2xl overflow-hidden fabric-weave px-5 sm:px-10 pt-10 sm:pt-12 pb-0 border border-white/10"
                style={{
                  backgroundColor: '#3f5732',
                  backgroundImage:
                    'radial-gradient(ellipse 80% 70% at 65% 25%, rgba(97,128,74,0.65) 0%, rgba(41,58,31,0.9) 100%)',
                }}
              >
                <div className="text-center max-w-md mx-auto mb-8">
                  <h3 className="text-[24px] sm:text-[28px] font-medium tracking-tight text-white">
                    Permissions & limits
                  </h3>
                  <p className="mt-2.5 text-[14px] sm:text-[15px] leading-relaxed text-white/85">
                    Set role boundaries, connector scopes and automated spend ceilings per venture.
                  </p>
                </div>

                {/* Inner Window */}
                <div className="max-w-xl mx-auto rounded-t-2xl bg-[#f7f7f8] text-[#141414] border border-white/40 shadow-[0_-10px_40px_rgba(0,0,0,0.28)] overflow-hidden">
                  <div className="h-9 px-4 bg-[#ebebee] border-b border-black/[0.06] flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e]" />
                    </div>
                    <span className="text-[11px] font-medium text-[#525252]">Venture controls</span>
                    <div className="w-10" />
                  </div>

                  <div className="p-4 sm:p-5 bg-white space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-black/[0.06]">
                      <div>
                        <div className="text-[10.5px] text-[#737373]">Policy matrix</div>
                        <div className="text-[16px] font-semibold text-[#141414]">
                          Portfolio governance
                        </div>
                      </div>
                      <span className="text-[11px] font-medium text-[#15803d] tabular-nums">
                        3 rules enforced
                      </span>
                    </div>

                    {[
                      {
                        title: 'Approval gate for external writes',
                        desc: 'Require finance lead sign-off before PO creation > ₹50,000.',
                        active: approvalGate,
                        toggle: () => setApprovalGate((v) => !v),
                      },
                      {
                        title: 'Monthly spend cap per venture',
                        desc: 'Pause non-critical workflow runs at 100% of allocated budget.',
                        active: spendCapEnabled,
                        toggle: () => setSpendCapEnabled((v) => !v),
                      },
                      {
                        title: 'SAML SSO & scoped OAuth tokens',
                        desc: 'Revoke connector access automatically on offboarding.',
                        active: ssoEnforced,
                        toggle: () => setSsoEnforced((v) => !v),
                      },
                    ].map((policy) => (
                      <div
                        key={policy.title}
                        className="rounded-xl border border-black/[0.07] bg-[#fafafa] px-3.5 py-3 flex items-center justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <div className="text-[12.5px] font-semibold text-[#141414]">
                            {policy.title}
                          </div>
                          <div className="text-[11px] text-[#666666] mt-0.5">{policy.desc}</div>
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={policy.active}
                          onClick={policy.toggle}
                          className={`w-10 h-6 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                            policy.active ? 'bg-[#141414]' : 'bg-[#d4d4d8]'
                          }`}
                        >
                          <span
                            className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                              policy.active ? 'translate-x-4' : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: Guardrails */}
            <div className="w-full shrink-0 px-1 sm:px-4">
              <div
                className="relative rounded-2xl overflow-hidden fabric-weave px-5 sm:px-10 pt-10 sm:pt-12 pb-0 border border-white/10"
                style={{
                  backgroundColor: '#5c4b7d',
                  backgroundImage:
                    'radial-gradient(ellipse 80% 70% at 45% 25%, rgba(126,105,172,0.65) 0%, rgba(65,50,96,0.9) 100%)',
                }}
              >
                <div className="text-center max-w-md mx-auto mb-8">
                  <h3 className="text-[24px] sm:text-[28px] font-medium tracking-tight text-white">
                    Guardrails
                  </h3>
                  <p className="mt-2.5 text-[14px] sm:text-[15px] leading-relaxed text-white/85">
                    Rules you set once apply to every chat, task and app.
                  </p>
                </div>

                {/* Inner Window: Support desk */}
                <div className="max-w-xl mx-auto rounded-t-2xl bg-[#f7f7f8] text-[#141414] border border-white/40 shadow-[0_-10px_40px_rgba(0,0,0,0.28)] overflow-hidden">
                  <div className="h-9 px-4 bg-[#ebebee] border-b border-black/[0.06] flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e]" />
                    </div>
                    <span className="text-[11px] font-medium text-[#525252]">Support desk</span>
                    <div className="w-10" />
                  </div>

                  <div className="p-4 sm:p-5 bg-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-[10.5px] text-[#737373]">Chats</div>
                        <div className="text-[16px] font-semibold text-[#141414]">
                          Refund request
                        </div>
                      </div>
                      <span className="text-[11px] font-mono text-[#737373] border border-black/[0.08] rounded-md px-2 py-0.5 tabular-nums">
                        #4821
                      </span>
                    </div>

                    {/* Interactive Guardrail Toggles matching Screenshot 6 */}
                    <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="rounded-xl border border-black/[0.08] bg-[#fafafa] px-3 py-2 flex items-center justify-between">
                        <span className="text-[11.5px] font-medium text-[#262626]">
                          Mask personal data
                        </span>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={maskPii}
                          onClick={() => setMaskPii((v) => !v)}
                          className={`w-9 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                            maskPii ? 'bg-[#141414]' : 'bg-[#d4d4d8]'
                          }`}
                        >
                          <span
                            className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                              maskPii ? 'translate-x-4' : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </div>
                      <div className="rounded-xl border border-black/[0.08] bg-[#fafafa] px-3 py-2 flex items-center justify-between">
                        <span className="text-[11.5px] font-medium text-[#262626]">
                          Block external email
                        </span>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={blockExternalEmail}
                          onClick={() => setBlockExternalEmail((v) => !v)}
                          className={`w-9 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                            blockExternalEmail ? 'bg-[#141414]' : 'bg-[#d4d4d8]'
                          }`}
                        >
                          <span
                            className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                              blockExternalEmail ? 'translate-x-4' : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </div>
                    </div>

                    {/* Chat thread */}
                    <div className="mt-3.5 space-y-2.5">
                      <div className="rounded-xl border border-black/[0.07] bg-white p-3">
                        <div className="flex items-center gap-2 text-[10.5px] text-[#737373]">
                          <span className="w-5 h-5 rounded-full bg-[#e4e4e7] text-[#3f3f46] text-[9px] font-semibold flex items-center justify-center">
                            RK
                          </span>
                          <span>Customer</span>
                        </div>
                        <p className="mt-1.5 text-[12px] text-[#262626] leading-relaxed">
                          Please refund my order. Call me on{' '}
                          <span className="font-mono text-[11px] bg-[#f4f4f5] px-1.5 py-0.5 rounded tabular-nums">
                            {maskPii ? '+91 98••• ••210' : '+91 98204 11210'}
                          </span>{' '}
                          , card ending{' '}
                          <span className="font-mono text-[11px] bg-[#f4f4f5] px-1.5 py-0.5 rounded tabular-nums">
                            {maskPii ? '•••• 4242' : '4532 8810 4242'}
                          </span>
                          .
                        </p>
                      </div>

                      <div className="rounded-xl border border-black/[0.07] bg-[#f4f4f5] p-3 ml-6">
                        <div className="text-[10.5px] text-[#737373]">Max · Support</div>
                        <p className="mt-1 text-[12px] text-[#262626]">
                          Sending the receipt to our payments vendor now.
                        </p>
                      </div>

                      <div
                        className={`rounded-xl border px-3 py-2 flex items-center gap-2 text-[11.5px] ${
                          blockExternalEmail
                            ? 'border-red-200 bg-red-50 text-red-900'
                            : 'border-amber-200 bg-[#fdf3d7] text-[#78490a]'
                        }`}
                      >
                        {blockExternalEmail ? (
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-red-700" />
                        ) : (
                          <Ban className="w-3.5 h-3.5 shrink-0 text-[#9a5b0d]" />
                        )}
                        <span>
                          {blockExternalEmail ? (
                            <>
                              Blocked outbound email to{' '}
                              <strong className="font-semibold">billing@vendor.io</strong> by policy.
                            </>
                          ) : (
                            <>
                              Email sent to <strong className="font-semibold">billing@vendor.io</strong>,
                              an external domain.
                            </>
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
