import { Lock, ShieldCheck } from 'lucide-react';
import { ClaudeIcon, GeminiIcon, McpIcon, OpenAIIcon } from './AiToolIcons';
import {
  DriveIcon,
  GmailIcon,
  LinearIcon,
  SheetsIcon,
  SlackIcon,
  SnowflakeIcon,
  StripeIcon,
} from './BrandMark';

interface BlogCoverArtProps {
  articleId: string;
  className?: string;
}

export function BlogCoverArt({ articleId, className = '' }: BlogCoverArtProps) {
  if (articleId === 'mcp-venture-bridge') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81] flex items-center justify-center p-5 select-none ${className}`}
      >
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'radial-gradient(rgba(165,180,252,0.45) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
          aria-hidden="true"
        />
        <div
          className="absolute -right-8 -top-8 w-44 h-44 rounded-full bg-indigo-400/25 blur-2xl"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-[290px] rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 p-4 text-white shadow-2xl">
          <div className="flex items-center justify-between text-[10px] font-mono text-indigo-200">
            <span className="inline-flex items-center gap-1.5">
              <McpIcon className="w-3.5 h-3.5 text-indigo-300" />
              <span>MCP TENANT BRIDGE</span>
            </span>
            <span className="text-emerald-300">ACTIVE</span>
          </div>

          <div className="mt-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-8 h-8 rounded-xl bg-white flex items-center justify-center shadow-sm">
                <ClaudeIcon className="w-4 h-4" />
              </span>
              <span className="w-8 h-8 rounded-xl bg-white text-[#111111] flex items-center justify-center shadow-sm">
                <OpenAIIcon className="w-4 h-4" />
              </span>
              <span className="w-8 h-8 rounded-xl bg-white flex items-center justify-center shadow-sm">
                <GeminiIcon className="w-4 h-4" />
              </span>
            </div>

            <div className="h-[2px] flex-1 bg-gradient-to-r from-indigo-300/70 to-emerald-300/80 rounded-full" />

            <div className="flex items-center gap-1.5">
              <span className="w-8 h-8 rounded-xl bg-white flex items-center justify-center shadow-sm">
                <SnowflakeIcon className="w-4 h-4" />
              </span>
              <span className="w-8 h-8 rounded-xl bg-white flex items-center justify-center shadow-sm">
                <LinearIcon className="w-4 h-4" />
              </span>
            </div>
          </div>

          <div className="mt-3.5 pt-2.5 border-t border-white/10 flex items-center justify-between text-[10.5px] text-indigo-100/90">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              <span>6 ventures scoped</span>
            </span>
            <span className="font-mono text-indigo-200/80">18 ms</span>
          </div>
        </div>
      </div>
    );
  }

  if (articleId === 'month-end-close-automation') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#064e3b] via-[#065f46] to-[#0f766e] flex items-center justify-center p-5 select-none ${className}`}
      >
        <div
          className="absolute -left-10 -bottom-10 w-44 h-44 rounded-full bg-emerald-300/20 blur-2xl"
          aria-hidden="true"
        />
        <div className="relative z-10 w-full max-w-[290px] rounded-2xl bg-white text-[#141414] p-4 shadow-2xl">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.06em] text-[#737373]">
                RECONCILIATION LOOP
              </div>
              <div className="text-[18px] font-semibold tracking-tight text-[#141414] tabular-nums">
                14 min close
              </div>
            </div>
            <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
              -94% time
            </span>
          </div>

          <div className="mt-3.5 flex items-center justify-between gap-2 rounded-xl bg-[#fafafa] border border-black/[0.06] px-3 py-2">
            <GmailIcon className="w-4 h-4" />
            <div className="h-px flex-1 bg-emerald-300" />
            <DriveIcon className="w-4 h-4" />
            <div className="h-px flex-1 bg-emerald-300" />
            <SheetsIcon className="w-4 h-4" />
            <div className="h-px flex-1 bg-emerald-300" />
            <SlackIcon className="w-4 h-4" />
          </div>

          <div className="mt-3 flex items-end gap-1.5 h-6">
            {[38, 52, 64, 72, 86, 94, 100].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm bg-emerald-600/85"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (articleId === 'zero-egress-pii-guardrails') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#09090b] via-[#18181b] to-[#27272a] flex items-center justify-center p-5 select-none ${className}`}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
          aria-hidden="true"
        />
        <div
          className="absolute right-0 top-0 w-36 h-36 rounded-full bg-cyan-500/15 blur-2xl"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-[290px] rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/12 p-4 text-white shadow-2xl">
          <div className="flex items-center justify-between text-[10.5px] font-mono text-neutral-300">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-cyan-300" />
              <span>ZERO-EGRESS BOUNDARY</span>
            </span>
          </div>

          <div className="mt-3 space-y-2 font-mono text-[10.5px]">
            <div className="flex items-center justify-between rounded-lg bg-black/40 border border-white/10 px-2.5 py-1.5">
              <span className="text-neutral-400">card_pan</span>
              <span className="text-cyan-300">[TOKEN_84A2]</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-black/40 border border-white/10 px-2.5 py-1.5">
              <span className="text-neutral-400">tax_id</span>
              <span className="text-emerald-300">[REDACTED]</span>
            </div>
          </div>

          <div className="mt-3 text-[10.5px] text-neutral-400 flex items-center justify-between">
            <span>Deterministic runtime mask</span>
            <span className="text-emerald-400 font-medium">Verified</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#172554] via-[#1d4ed8] to-[#0284c7] flex items-center justify-center p-5 select-none ${className}`}
    >
      <div
        className="absolute -right-8 bottom-0 w-44 h-44 rounded-full bg-sky-300/25 blur-2xl"
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-[290px] grid grid-cols-2 gap-2.5">
        <div className="rounded-xl bg-white p-3 text-[#141414] shadow-lg">
          <div className="flex items-center justify-between">
            <StripeIcon className="w-4 h-4" />
            <span className="text-[10px] font-mono text-emerald-700">+18%</span>
          </div>
          <div className="mt-2.5 text-[11px] text-[#737373]">Venture runway</div>
          <div className="text-[16px] font-semibold tabular-nums">24.5 mo</div>
        </div>

        <div className="rounded-xl bg-white/95 p-3 text-[#141414] shadow-lg">
          <div className="flex items-center justify-between">
            <LinearIcon className="w-4 h-4" />
            <span className="text-[10px] font-mono text-blue-700">Live</span>
          </div>
          <div className="mt-2.5 text-[11px] text-[#737373]">Ops workflows</div>
          <div className="text-[16px] font-semibold tabular-nums">42 active</div>
        </div>

        <div className="col-span-2 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 px-3 py-2 text-white flex items-center justify-between text-[11px]">
          <span className="font-medium">Composable venture modules</span>
          <span className="font-mono text-sky-100">Day 1 ready</span>
        </div>
      </div>
    </div>
  );
}
