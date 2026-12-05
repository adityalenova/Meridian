import { useState, type ReactNode } from 'react';
import { CheckCircle2, Cpu, Globe, ShieldCheck, Webhook } from 'lucide-react';
import { MeridianMark } from './BrandMark';

type ProtocolModeId = 'mcp' | 'http' | 'native';

interface ProtocolMode {
  id: ProtocolModeId;
  label: string;
  headline: string;
  transport: string;
  latency: string;
  accentHex: string;
  description: string;
  activeLeftIds: string[];
  activeRightIds: string[];
  sampleTrace: string;
}

interface EndpointNode {
  id: string;
  name: string;
  sublabel: string;
  icon: ReactNode;
}

const PROTOCOL_MODES: ProtocolMode[] = [
  {
    id: 'mcp',
    label: 'MCP Bridge',
    headline: 'Model Context Protocol',
    transport: 'JSON-RPC 2.0 · Scoped OAuth',
    latency: '18 ms median',
    accentHex: '#6366f1',
    description:
      'Expose internal tools, warehouses, and issue queues directly to Claude, Gemini, and coding assistants with per-venture tenant keys.',
    activeLeftIds: ['claude', 'gemini', 'apps'],
    activeRightIds: ['snowflake', 'linear', 'github'],
    sampleTrace: 'mcp.call("snowflake.query_cohorts", { venture: "kestrel", maskPII: true })',
  },
  {
    id: 'http',
    label: 'HTTP & Webhooks',
    headline: 'Typed REST & Event Hooks',
    transport: 'HTTPS · HMAC Verified',
    latency: '14 ms median',
    accentHex: '#0ea5e9',
    description:
      'Wrap any legacy ERP, custom microservice, or partner webhook in a schema-validated connector without provisioning middleware.',
    activeLeftIds: ['gemini', 'apps'],
    activeRightIds: ['stripe', 'github', 'slack'],
    sampleTrace: 'POST /webhooks/stripe/dispute -> routeTo("#risk-ops", { attachEvidence: true })',
  },
  {
    id: 'native',
    label: 'Native Connectors',
    headline: '1,100+ Managed Integrations',
    transport: 'OAuth Vault · Live Sync',
    latency: '11 ms median',
    accentHex: '#10b981',
    description:
      'Connect Google Workspace, Slack, Linear, Stripe, and Asana out of the box with zero API key sprawl across subsidiary teams.',
    activeLeftIds: ['claude', 'apps'],
    activeRightIds: ['slack', 'asana', 'stripe', 'linear'],
    sampleTrace: 'workflow.sync("month-end-close", { sources: ["gmail", "drive", "stripe"] })',
  },
];

const LEFT_SOURCES: EndpointNode[] = [
  {
    id: 'claude',
    name: 'Claude & IDEs',
    sublabel: 'Coding & reasoning agents',
    icon: <Cpu className="w-4 h-4 text-[#d97757]" />,
  },
  {
    id: 'gemini',
    name: 'Gemini Models',
    sublabel: 'Multimodal & workflow engine',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
        <path
          d="M12 3.5c.8 4.4 4.1 7.7 8.5 8.5-4.4.8-7.7 4.1-8.5 8.5-.8-4.4-4.1-7.7-8.5-8.5 4.4-.8 7.7-4.1 8.5-8.5z"
          fill="#6366f1"
        />
      </svg>
    ),
  },
  {
    id: 'apps',
    name: 'Venture Apps',
    sublabel: 'Internal portals & cron jobs',
    icon: <Globe className="w-4 h-4 text-[#141414]" />,
  },
];

const RIGHT_TARGETS: EndpointNode[] = [
  {
    id: 'snowflake',
    name: 'Snowflake',
    sublabel: 'Read-only SQL',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
        <path
          d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"
          stroke="#29B5E8"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'stripe',
    name: 'Stripe',
    sublabel: 'Billing & disputes',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="4" fill="#635BFF" />
        <path d="M12 8.5v7M9.5 11.5h5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'linear',
    name: 'Linear',
    sublabel: 'Issue triage',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
        <circle cx="12" cy="12" r="8" fill="#5E6AD2" opacity="0.2" />
        <path d="M7 16l9-9M9 18l9-9" stroke="#5E6AD2" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'slack',
    name: 'Slack',
    sublabel: 'Approval threads',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
        <circle cx="8" cy="8" r="2.2" fill="#E01E5A" />
        <circle cx="16" cy="8" r="2.2" fill="#36C5F0" />
        <circle cx="8" cy="16" r="2.2" fill="#2EB67D" />
        <circle cx="16" cy="16" r="2.2" fill="#ECB22E" />
      </svg>
    ),
  },
  {
    id: 'github',
    name: 'GitHub',
    sublabel: 'Deploy webhooks',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#141414]" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.36-1.34-3.36-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.84c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
      </svg>
    ),
  },
  {
    id: 'asana',
    name: 'Asana',
    sublabel: 'Ops milestones',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
        <circle cx="12" cy="7.5" r="2.8" fill="#F06A6A" />
        <circle cx="7.5" cy="15.5" r="2.8" fill="#F06A6A" />
        <circle cx="16.5" cy="15.5" r="2.8" fill="#F06A6A" />
      </svg>
    ),
  },
];

export function UsbStackSection() {
  const [activeModeId, setActiveModeId] = useState<ProtocolModeId>('mcp');
  const activeMode =
    PROTOCOL_MODES.find((m) => m.id === activeModeId) ?? PROTOCOL_MODES[0];

  return (
    <section
      id="usb-stack"
      className="relative overflow-hidden bg-[#fafafa] text-[#141414] py-20 sm:py-28 px-5 sm:px-8 border-t border-black/[0.06]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading + Protocol Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-[13px] font-medium text-[#737373]">Universal connectivity</div>
            <h2 className="mt-1.5 text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#141414]">
              One protocol router for your entire AI stack
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.6] text-[#525252]">
              Route any agent, coding assistant, or internal app through a single audited fabric across 1,100+ native integrations, HTTP endpoints, and MCP servers.
            </p>
          </div>

          {/* Interactive Protocol Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Protocol routing mode"
            className="inline-flex p-1 rounded-xl bg-white border border-black/[0.09] shadow-xs self-start lg:self-auto"
          >
            {PROTOCOL_MODES.map((mode) => {
              const isSelected = mode.id === activeModeId;
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveModeId(mode.id)}
                  className={`px-3.5 py-2 rounded-lg text-[13px] font-medium transition-all whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-[#141414] text-white shadow-xs'
                      : 'text-[#525252] hover:text-[#141414]'
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Animated Signal Matrix Card */}
        <div className="mt-10 rounded-3xl bg-white border border-black/[0.08] shadow-[0_24px_60px_rgba(15,23,42,0.06)] p-6 sm:p-9 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr_280px] gap-6 items-center relative z-10">
            {/* Column 1: AI & App Callers */}
            <div className="space-y-3">
              <div className="text-[11.5px] font-mono uppercase tracking-[0.08em] text-[#737373]">
                Callers &amp; Agents
              </div>
              {LEFT_SOURCES.map((node) => {
                const isActive = activeMode.activeLeftIds.includes(node.id);
                return (
                  <div
                    key={node.id}
                    className={`rounded-2xl border p-3.5 flex items-center gap-3 transition-all duration-300 ${
                      isActive
                        ? 'bg-white border-black/[0.16] shadow-[0_8px_24px_rgba(15,23,42,0.06)] opacity-100'
                        : 'bg-[#fafafa] border-black/[0.06] opacity-50'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#fafafa] border border-black/[0.07] flex items-center justify-center shrink-0">
                      {node.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[14px] font-medium text-[#141414] truncate">
                        {node.name}
                      </div>
                      <div className="text-[12px] text-[#737373] truncate">{node.sublabel}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Center: Animated Signal Streams + Meridian Router Core */}
            <div className="relative py-6 lg:py-0 flex flex-col items-center justify-center">
              {/* Desktop Animated SVG Circuit Lines */}
              <svg
                viewBox="0 0 420 260"
                className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                {/* Left -> Center lanes */}
                {[52, 130, 208].map((y, idx) => {
                  const sourceId = LEFT_SOURCES[idx].id;
                  const isActive = activeMode.activeLeftIds.includes(sourceId);
                  const pathD = `M 0 ${y} C 85 ${y}, 115 130, 175 130`;
                  return (
                    <g key={sourceId}>
                      <path
                        d={pathD}
                        fill="none"
                        stroke="#e5e5e5"
                        strokeWidth="1.5"
                      />
                      {isActive && (
                        <path
                          d={pathD}
                          fill="none"
                          stroke={activeMode.accentHex}
                          strokeWidth="2"
                          strokeLinecap="round"
                          className="animate-dash-flow"
                        />
                      )}
                    </g>
                  );
                })}

                {/* Center -> Right lanes */}
                {[38, 130, 222].map((y, idx) => {
                  const targetPairActive = activeMode.activeRightIds.some((id) =>
                    idx === 0
                      ? id === 'snowflake' || id === 'stripe'
                      : idx === 1
                        ? id === 'linear' || id === 'slack'
                        : id === 'github' || id === 'asana',
                  );
                  const pathD = `M 245 130 C 305 130, 335 ${y}, 420 ${y}`;
                  return (
                    <g key={y}>
                      <path
                        d={pathD}
                        fill="none"
                        stroke="#e5e5e5"
                        strokeWidth="1.5"
                      />
                      {targetPairActive && (
                        <path
                          d={pathD}
                          fill="none"
                          stroke={activeMode.accentHex}
                          strokeWidth="2"
                          strokeLinecap="round"
                          className="animate-dash-flow"
                        />
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Center Meridian Router Card */}
              <div className="relative z-10 w-full max-w-[270px] rounded-2xl bg-[#09090b] text-white p-5 shadow-[0_22px_50px_rgba(9,9,11,0.22)] border border-white/10">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-white/[0.1] flex items-center justify-center">
                    <MeridianMark className="w-5 h-5 text-white" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{activeMode.latency}</span>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="text-[11px] font-mono uppercase tracking-[0.08em] text-neutral-400">
                    {activeMode.transport}
                  </div>
                  <div className="mt-1 text-[17px] font-semibold tracking-tight text-white">
                    {activeMode.headline}
                  </div>
                </div>

                <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between text-[11.5px] text-neutral-300">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>PII &amp; spend guard</span>
                  </span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                </div>
              </div>
            </div>

            {/* Column 3: Enterprise Systems */}
            <div>
              <div className="text-[11.5px] font-mono uppercase tracking-[0.08em] text-[#737373] mb-3">
                Enterprise Targets
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {RIGHT_TARGETS.map((node) => {
                  const isActive = activeMode.activeRightIds.includes(node.id);
                  return (
                    <div
                      key={node.id}
                      className={`rounded-2xl border p-3 transition-all duration-300 ${
                        isActive
                          ? 'bg-white border-black/[0.16] shadow-[0_8px_20px_rgba(15,23,42,0.05)] opacity-100'
                          : 'bg-[#fafafa] border-black/[0.06] opacity-45'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-[#fafafa] border border-black/[0.06] flex items-center justify-center shrink-0">
                          {node.icon}
                        </div>
                        <span className="text-[13px] font-medium text-[#141414] truncate">
                          {node.name}
                        </span>
                      </div>
                      <div className="mt-1.5 text-[11px] text-[#737373] truncate">
                        {node.sublabel}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Trace & Protocol Summary Footer */}
          <div className="mt-8 pt-5 border-t border-black/[0.07] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="text-[13.5px] leading-[1.55] text-[#525252] max-w-xl">
              {activeMode.description}
            </p>
            <div className="rounded-xl bg-[#fafafa] border border-black/[0.07] px-3.5 py-2 flex items-center gap-2.5 overflow-x-auto shrink-0 max-w-full">
              <Webhook className="w-3.5 h-3.5 text-[#525252] shrink-0" />
              <code className="font-mono text-[11.5px] text-[#141414] whitespace-nowrap">
                {activeMode.sampleTrace}
              </code>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
