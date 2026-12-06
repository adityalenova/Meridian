import { useState, type ReactNode } from 'react';
import { CheckCircle2, Globe, ShieldCheck, Webhook } from 'lucide-react';
import {
  AsanaIcon,
  GitHubIcon,
  LinearIcon,
  MeridianMark,
  SlackIcon,
  SnowflakeIcon,
  StripeIcon,
} from './BrandMark';
import { ClaudeIcon, GeminiIcon } from './AiToolIcons';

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
    icon: <ClaudeIcon className="w-4 h-4" />,
  },
  {
    id: 'gemini',
    name: 'Gemini Models',
    sublabel: 'Multimodal & workflow engine',
    icon: <GeminiIcon className="w-4 h-4" />,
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
    icon: <SnowflakeIcon className="w-4 h-4" />,
  },
  {
    id: 'stripe',
    name: 'Stripe',
    sublabel: 'Billing & disputes',
    icon: <StripeIcon className="w-4 h-4" />,
  },
  {
    id: 'linear',
    name: 'Linear',
    sublabel: 'Issue triage',
    icon: <LinearIcon className="w-4 h-4" />,
  },
  {
    id: 'slack',
    name: 'Slack',
    sublabel: 'Approval threads',
    icon: <SlackIcon className="w-4 h-4" />,
  },
  {
    id: 'github',
    name: 'GitHub',
    sublabel: 'Deploy webhooks',
    icon: <GitHubIcon className="w-4 h-4" />,
  },
  {
    id: 'asana',
    name: 'Asana',
    sublabel: 'Ops milestones',
    icon: <AsanaIcon className="w-4 h-4" />,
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
