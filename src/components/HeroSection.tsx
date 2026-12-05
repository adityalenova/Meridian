import { useLayoutEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Check, FileText } from 'lucide-react';
import { DriveIcon, LinearIcon, SheetsIcon, SlackIcon, StripeIcon } from './BrandMark';
import { ClaudeIcon, GeminiIcon, McpIcon, OpenAIIcon } from './AiToolIcons';
import type { LegalRoute } from './FaqFooterSection';

interface HeroSectionProps {
  isSignedIn: boolean;
  signingIn: boolean;
  userEmail?: string | null;
  onGoogleSignInOrDashboard: () => void;
  onOpenGetInTouch: (email?: string) => void;
  onOpenLegal: (route: LegalRoute) => void;
}

type NodeKey = 'planner' | 'cluster' | 'strategist' | 'enablement' | 'launched';

const NODE_NOTES: Record<NodeKey, string> = {
  planner: 'Launch Planner syncs Linear milestones, budgets, and owners across every venture.',
  cluster: 'MCP connectors link Claude, OpenAI, and Gemini into one governed operational flow.',
  strategist: 'Pricing Strategist reads Drive models and Stripe revenue metrics for launch readiness.',
  enablement: 'Enablement syncs pitch decks, live Sheets, and playbooks for every venture.',
  launched: 'Guardrails verified, Slack approvals signed off, and venture live in production.',
};

interface FlowPaths {
  width: number;
  height: number;
  branchCoral: string;
  branchViolet: string;
  branchCyan: string;
  branchBlue: string;
  arrowCoral: string;
  arrowViolet: string;
  arrowCyan: string;
  arrowBlue: string;
  tailLeft: string;
  tailRight: string;
}

function buildStepPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  orientation: 'h-first' | 'v-first',
  midRatio = 0.5,
): string {
  const r = 16;
  if (orientation === 'h-first') {
    const mx = x1 + (x2 - x1) * midRatio;
    const dx1 = mx > x1 ? 1 : -1;
    const dy = y2 > y1 ? 1 : -1;
    const dx2 = x2 > mx ? 1 : -1;
    if (Math.abs(y2 - y1) < 4) {
      return `M ${x1} ${y1} L ${x2} ${y2}`;
    }
    const rx = Math.min(r, Math.abs(mx - x1) * 0.45, Math.abs(y2 - y1) * 0.45);
    const ry = Math.min(r, Math.abs(x2 - mx) * 0.45, Math.abs(y2 - y1) * 0.45);
    return [
      `M ${x1} ${y1}`,
      `L ${mx - dx1 * rx} ${y1}`,
      `Q ${mx} ${y1} ${mx} ${y1 + dy * rx}`,
      `L ${mx} ${y2 - dy * ry}`,
      `Q ${mx} ${y2} ${mx + dx2 * ry} ${y2}`,
      `L ${x2} ${y2}`,
    ].join(' ');
  } else {
    const my = y1 + (y2 - y1) * midRatio;
    const dy1 = my > y1 ? 1 : -1;
    const dx = x2 > x1 ? 1 : -1;
    const dy2 = y2 > my ? 1 : -1;
    if (Math.abs(x2 - x1) < 4) {
      return `M ${x1} ${y1} L ${x2} ${y2}`;
    }
    const ry = Math.min(r, Math.abs(my - y1) * 0.45, Math.abs(x2 - x1) * 0.45);
    const rx = Math.min(r, Math.abs(y2 - my) * 0.45, Math.abs(x2 - x1) * 0.45);
    return [
      `M ${x1} ${y1}`,
      `L ${x1} ${my - dy1 * ry}`,
      `Q ${x1} ${my} ${x1 + dx * ry} ${my}`,
      `L ${x2 - dx * rx} ${my}`,
      `Q ${x2} ${my} ${x2} ${my + dy2 * rx}`,
      `L ${x2} ${y2}`,
    ].join(' ');
  }
}

function GoogleGIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" aria-hidden="true">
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

export function HeroSection({
  isSignedIn,
  signingIn,
  userEmail,
  onGoogleSignInOrDashboard,
  onOpenGetInTouch,
  onOpenLegal,
}: HeroSectionProps) {
  const [workEmail, setWorkEmail] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [activeNode, setActiveNode] = useState<NodeKey>('cluster');
  const [paths, setPaths] = useState<FlowPaths | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const plannerRef = useRef<HTMLButtonElement>(null);
  const clusterRef = useRef<HTMLButtonElement>(null);
  const driveRef = useRef<HTMLDivElement>(null);
  const strategistRef = useRef<HTMLButtonElement>(null);
  const slackRef = useRef<HTMLDivElement>(null);
  const launchedRef = useRef<HTMLButtonElement>(null);
  const sheetsRef = useRef<HTMLDivElement>(null);
  const enablementRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const computePaths = () => {
      const stage = stageRef.current;
      const planner = plannerRef.current;
      const cluster = clusterRef.current;
      const drive = driveRef.current;
      const strategist = strategistRef.current;
      const slack = slackRef.current;
      const launched = launchedRef.current;
      const sheets = sheetsRef.current;
      const enablement = enablementRef.current;

      if (
        !stage ||
        !planner ||
        !cluster ||
        !drive ||
        !strategist ||
        !slack ||
        !launched ||
        !sheets ||
        !enablement
      ) {
        return;
      }

      const s = stage.getBoundingClientRect();
      if (s.width < 900) {
        setPaths(null);
        return;
      }

      const rel = (el: HTMLElement) => {
        const r = el.getBoundingClientRect();
        return {
          left: r.left - s.left,
          right: r.right - s.left,
          top: r.top - s.top,
          bottom: r.bottom - s.top,
          width: r.width,
          height: r.height,
          cx: r.left - s.left + r.width / 2,
          cy: r.top - s.top + r.height / 2,
        };
      };

      const p = rel(planner);
      const c = rel(cluster);
      const d = rel(drive);
      const st = rel(strategist);
      const sl = rel(slack);
      const ln = rel(launched);
      const sh = rel(sheets);
      const en = rel(enablement);

      // 1. Coral-Amber: Planner right -> Cluster left
      const pRightY = p.top + p.height * 0.42;
      const branchCoral = buildStepPath(p.right, pRightY, c.left, c.cy, 'h-first', 0.52);
      const arrowCoral = `M ${c.left - 7} ${c.cy - 5} L ${c.left - 1} ${c.cy} L ${c.left - 7} ${c.cy + 5}`;

      // 2. Violet-Pink: Cluster right -> Drive left, then Drive right -> L-elbow down into Strategist top
      const seg2a = buildStepPath(c.right, c.cy, d.left, d.cy, 'h-first', 0.5);
      const rCorner = Math.min(18, Math.max(4, Math.abs(st.cx - d.right) * 0.45), Math.max(4, Math.abs(st.top - d.cy) * 0.45));
      const seg2bClean =
        st.top > d.cy + 4
          ? ` L ${st.cx - rCorner} ${d.cy} Q ${st.cx} ${d.cy} ${st.cx} ${d.cy + rCorner} L ${st.cx} ${st.top}`
          : buildStepPath(d.right, d.cy, st.cx, st.top, 'h-first', 0.82).replace(/^M [^ ]+ [^ ]+/, '');
      const branchViolet = `${seg2a} M ${d.left} ${d.cy} L ${d.right} ${d.cy}${seg2bClean}`;
      const arrowViolet = `M ${st.cx - 5} ${st.top - 7} L ${st.cx} ${st.top - 1} L ${st.cx + 5} ${st.top - 7}`;

      // 3. Cyan-Emerald: Strategist bottom -> Slack top, Slack bottom -> Launched top
      const seg3a = buildStepPath(st.cx, st.bottom, sl.cx, sl.top, 'v-first', 0.5);
      const seg3b = buildStepPath(sl.cx, sl.bottom, ln.cx, ln.top, 'v-first', 0.5);
      const branchCyan = `${seg3a} M ${sl.cx} ${sl.top} L ${sl.cx} ${sl.bottom} ${seg3b.replace(/^M [^ ]+ [^ ]+/, '')}`;
      const arrowCyan = `M ${ln.cx - 5} ${ln.top - 7} L ${ln.cx} ${ln.top - 1} L ${ln.cx + 5} ${ln.top - 7}`;

      // 4. Blue-Indigo: Planner bottom -> Sheets top, Sheets bottom -> Enablement top
      const pBottomX = p.left + p.width * 0.34;
      const seg4a = buildStepPath(pBottomX, p.bottom, sh.cx, sh.top, 'v-first', 0.48);
      const seg4b = buildStepPath(sh.cx, sh.bottom, en.cx, en.top, 'v-first', 0.5);
      const branchBlue = `${seg4a} M ${sh.cx} ${sh.top} L ${sh.cx} ${sh.bottom} ${seg4b.replace(/^M [^ ]+ [^ ]+/, '')}`;
      const arrowBlue = `M ${en.cx - 5} ${en.top - 7} L ${en.cx} ${en.top - 1} L ${en.cx + 5} ${en.top - 7}`;

      const tailLeft = `M ${en.cx} ${en.bottom} L ${en.cx} ${s.height}`;
      const tailRight = `M ${ln.cx} ${ln.bottom} L ${ln.cx} ${s.height}`;

      setPaths({
        width: s.width,
        height: s.height,
        branchCoral,
        branchViolet,
        branchCyan,
        branchBlue,
        arrowCoral,
        arrowViolet,
        arrowCyan,
        arrowBlue,
        tailLeft,
        tailRight,
      });
    };

    computePaths();
    const observer = new ResizeObserver(() => computePaths());
    if (stageRef.current) observer.observe(stageRef.current);

    let cancelled = false;
    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!cancelled) computePaths();
      });
    }

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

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
      className="relative bg-white text-[#141414] overflow-hidden pt-6 sm:pt-8 pb-12 sm:pb-16"
    >
      {/* 3-Column Non-Overlapping Flowchart Frame on Desktop */}
      <div
        ref={stageRef}
        className="relative max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Dynamic Pixel-Locked Multicolor Flowchart SVG Layer */}
        {paths && (
          <svg
            viewBox={`0 0 ${paths.width} ${paths.height}`}
            fill="none"
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-0"
          >
            <defs>
              <linearGradient id="flowCoralAmber" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f97316" />
                <stop offset="50%" stopColor="#f43f5e" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>

              <linearGradient id="flowVioletPink" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ec4899" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#6366f1" />
              </linearGradient>

              <linearGradient id="flowCyanEmerald" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="50%" stopColor="#14b8a6" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>

              <linearGradient id="flowBlueIndigo" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="55%" stopColor="#0ea5e9" />
                <stop offset="100%" stopColor="#6366f1" />
              </linearGradient>

              <linearGradient id="flowTailLeft" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
              </linearGradient>

              <linearGradient id="flowTailRight" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Branch 1: Coral -> Pink */}
            <path
              d={paths.branchCoral}
              stroke="url(#flowCoralAmber)"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity={activeNode === 'planner' || activeNode === 'cluster' ? 1 : 0.85}
            />
            <path
              d={paths.arrowCoral}
              stroke="#ec4899"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Branch 2: Pink -> Violet -> Indigo */}
            <path
              d={paths.branchViolet}
              stroke="url(#flowVioletPink)"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity={activeNode === 'cluster' || activeNode === 'strategist' ? 1 : 0.85}
            />
            <path
              d={paths.arrowViolet}
              stroke="#6366f1"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Branch 3: Cyan -> Teal -> Emerald */}
            <path
              d={paths.branchCyan}
              stroke="url(#flowCyanEmerald)"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity={activeNode === 'strategist' || activeNode === 'launched' ? 1 : 0.85}
            />
            <path
              d={paths.arrowCyan}
              stroke="#10b981"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Branch 4: Blue -> Sky -> Indigo */}
            <path
              d={paths.branchBlue}
              stroke="url(#flowBlueIndigo)"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity={activeNode === 'planner' || activeNode === 'enablement' ? 1 : 0.85}
            />
            <path
              d={paths.arrowBlue}
              stroke="#6366f1"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Bottom exit tails */}
            <path d={paths.tailLeft} stroke="url(#flowTailLeft)" strokeWidth="2" />
            <path d={paths.tailRight} stroke="url(#flowTailRight)" strokeWidth="2" />

            {/* Live traveling pulses along each flowchart branch */}
            <circle r="3.5" fill="#f43f5e">
              <animateMotion dur="3.4s" repeatCount="indefinite" path={paths.branchCoral} />
            </circle>
            <circle r="3.5" fill="#8b5cf6">
              <animateMotion dur="4.2s" repeatCount="indefinite" path={paths.branchViolet} />
            </circle>
            <circle r="3.5" fill="#10b981">
              <animateMotion dur="3.8s" repeatCount="indefinite" path={paths.branchCyan} />
            </circle>
            <circle r="3.5" fill="#3b82f6">
              <animateMotion dur="4.0s" repeatCount="indefinite" path={paths.branchBlue} />
            </circle>
          </svg>
        )}

        {/* Structural 3-Column Grid ensures flowchart cards NEVER collide with text */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)_232px] xl:grid-cols-[248px_minmax(0,1fr)_260px] gap-6 xl:gap-10 items-stretch lg:min-h-[600px]">
          {/* LEFT FLOWCHART RAIL */}
          <div className="hidden lg:flex flex-col justify-between items-start pt-10 pb-8">
            <button
              ref={plannerRef}
              type="button"
              onClick={() => setActiveNode('planner')}
              style={{ transform: 'rotate(-1.5deg)' }}
              className={`relative w-full text-left rounded-2xl bg-white px-4 py-4 border transition-all duration-150 shadow-[0_14px_34px_rgba(15,23,42,0.07)] cursor-pointer ${
                activeNode === 'planner'
                  ? 'border-[#f43f5e]/55 ring-2 ring-[#f43f5e]/15'
                  : 'border-black/[0.08] hover:border-black/25'
              }`}
            >
              <span className="absolute -right-1 top-[42%] w-2 h-2 rounded-full bg-[#f97316] ring-2 ring-white" />
              <span className="absolute left-[34%] -bottom-1 -translate-x-1/2 w-2 h-2 rounded-full bg-[#3b82f6] ring-2 ring-white" />

              <div className="text-[17px] xl:text-[18px] leading-[1.2] font-medium tracking-[-0.02em] text-[#141414]">
                Launch venture
                <br />
                in 4 weeks
              </div>

              <div className="mt-3 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-white border border-black/[0.08] shadow-xs flex items-center justify-center shrink-0">
                  <LinearIcon className="w-4 h-4" />
                </span>
                <span className="rounded-md bg-[#86efac] px-2.5 py-1 text-[11px] font-medium text-[#14532d] whitespace-nowrap">
                  Launch Planner
                </span>
              </div>
            </button>

            {/* Left-Middle Sheets Node */}
            <div className="w-full flex justify-center">
              <div
                ref={sheetsRef}
                className="relative flex items-center justify-center w-9 h-9 rounded-full bg-white border border-[#0ea5e9]/35 shadow-xs"
                aria-hidden="true"
              >
                <span className="absolute left-1/2 -top-1 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#0ea5e9]" />
                <span className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#6366f1]" />
                <SheetsIcon className="w-4 h-4" />
              </div>
            </div>

            {/* Bottom-Left Enablement Card */}
            <div className="w-full flex justify-center">
              <button
                ref={enablementRef}
                type="button"
                onClick={() => setActiveNode('enablement')}
                style={{ transform: 'rotate(1.4deg)' }}
                className={`relative h-[56px] inline-flex items-center gap-3 rounded-2xl bg-white px-5 border transition-all duration-150 shadow-[0_12px_30px_rgba(15,23,42,0.06)] cursor-pointer ${
                  activeNode === 'enablement'
                    ? 'border-[#6366f1]/55 ring-2 ring-[#6366f1]/15'
                    : 'border-black/[0.08] hover:border-black/25'
                }`}
              >
                <span className="absolute left-1/2 -top-1 -translate-x-1/2 w-2 h-2 rounded-full bg-[#6366f1] ring-2 ring-white" />
                <span className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#6366f1]" />
                <span className="w-8 h-8 rounded-lg bg-[#2563eb] text-white flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </span>
                <span className="text-[16px] xl:text-[17px] font-medium tracking-[-0.015em] text-[#141414]">
                  Enablement
                </span>
              </button>
            </div>
          </div>

          {/* CENTER SAFE COLUMN (Top Cluster Row + Main Hero Core) */}
          <div className="flex flex-col items-center justify-between pt-2 pb-6">
            {/* Top Flowchart Rail Row inside Center Column */}
            <div className="w-full relative flex items-center justify-center mb-8 lg:mb-10 min-h-[56px]">
              <button
                ref={clusterRef}
                type="button"
                onClick={() => setActiveNode('cluster')}
                className={`group relative h-[48px] inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 border transition-all duration-150 shadow-[0_10px_28px_rgba(236,72,153,0.12)] cursor-pointer ${
                  activeNode === 'cluster'
                    ? 'border-[#ec4899]/55 ring-4 ring-[#ec4899]/10'
                    : 'border-[#ec4899]/30 ring-4 ring-[#ec4899]/[0.06] hover:border-[#ec4899]/60'
                }`}
                aria-label="MCP and AI model connectors"
              >
                <span className="hidden lg:block absolute -left-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#ec4899] ring-2 ring-white" />
                <span className="hidden lg:block absolute -right-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#8b5cf6] ring-2 ring-white" />

                <span
                  title="Model Context Protocol (MCP)"
                  className="w-8 h-8 rounded-full bg-[#141414] text-white flex items-center justify-center shrink-0"
                >
                  <McpIcon className="w-4 h-4" />
                </span>
                <span
                  title="Claude"
                  className="w-8 h-8 rounded-full bg-[#fff7ed] border border-[#fdba74]/45 flex items-center justify-center shrink-0"
                >
                  <ClaudeIcon className="w-4 h-4" />
                </span>
                <span
                  title="OpenAI"
                  className="w-8 h-8 rounded-full bg-[#eef2ff] border border-[#c7d2fe]/60 text-[#111111] flex items-center justify-center shrink-0"
                >
                  <OpenAIIcon className="w-4 h-4" />
                </span>
                <span
                  title="Gemini"
                  className="w-8 h-8 rounded-full bg-[#f0f9ff] border border-[#bae6fd]/60 flex items-center justify-center shrink-0"
                >
                  <GeminiIcon className="w-4 h-4" />
                </span>
              </button>

              {/* Drive mini-node placed cleanly on the top-right branch above headline */}
              <div
                ref={driveRef}
                className="hidden lg:flex absolute right-4 xl:right-10 top-6 items-center justify-center w-8 h-8 rounded-full bg-white border border-[#8b5cf6]/30 shadow-xs"
                aria-hidden="true"
              >
                <span className="absolute -left-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#8b5cf6]" />
                <span className="absolute -right-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#6366f1]" />
                <DriveIcon className="w-4 h-4" />
              </div>
            </div>

            {/* Center Headline, Actions, and Email Capture */}
            <div className="w-full max-w-[540px] mx-auto text-center my-auto py-2">
              <h1 className="text-[clamp(2.25rem,4.1vw,4.1rem)] font-medium leading-[1.04] tracking-[-0.035em] text-[#111111]">
                Scale your ventures
                <br />
                with governed AI
              </h1>

              <p className="mt-5 text-[15.5px] sm:text-[17.5px] leading-[1.55] text-[#525252] max-w-[470px] mx-auto">
                AI that understands your operations, keeps venture workflows moving, and enforces your guardrails
              </p>

              <div className="mt-8 max-w-[460px] mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    disabled={signingIn}
                    onClick={onGoogleSignInOrDashboard}
                    className="h-12 px-5 rounded-full border border-[#141414]/55 bg-white hover:border-[#141414] hover:bg-[#fafafa] active:scale-[0.99] flex items-center justify-center gap-2.5 text-[14.5px] font-medium text-[#141414] transition-all cursor-pointer whitespace-nowrap disabled:opacity-60"
                  >
                    <GoogleGIcon />
                    <span>
                      {signingIn
                        ? 'Signing in...'
                        : isSignedIn
                          ? 'Open dashboard'
                          : 'Google'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenGetInTouch()}
                    className="h-12 px-5 rounded-full border border-[#141414]/55 bg-white hover:border-[#141414] hover:bg-[#fafafa] active:scale-[0.99] flex items-center justify-center gap-2 text-[14.5px] font-medium text-[#141414] transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span>{isSignedIn && userEmail ? 'Request setup' : 'Get in touch'}</span>
                    <ArrowRight className="w-4 h-4 text-[#525252]" />
                  </button>
                </div>

                <div className="my-4 flex items-center gap-4 text-[13px] text-[#737373]">
                  <span className="h-px flex-1 bg-black/[0.08]" />
                  <span>or</span>
                  <span className="h-px flex-1 bg-black/[0.08]" />
                </div>

                <form
                  onSubmit={handleContinueSubmit}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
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
                    className="flex-1 h-12 rounded-lg border border-black/[0.16] bg-white px-4 text-[14.5px] text-[#141414] placeholder:text-[#737373] focus:outline-none focus:ring-2 focus:ring-[#141414]/15 focus:border-[#141414]"
                  />
                  <button
                    type="submit"
                    className="h-12 px-8 rounded-full bg-[#111111] text-white text-[14.5px] font-medium hover:bg-[#262626] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Continue
                  </button>
                </form>

                {emailError && (
                  <p role="alert" className="mt-2 text-left text-[12.5px] text-red-600">
                    {emailError}
                  </p>
                )}

                <p className="mt-4 text-[12px] text-[#525252]">
                  By signing up, you agree to Meridian’s{' '}
                  <a
                    href="/terms-of-service"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenLegal('terms');
                    }}
                    className="underline underline-offset-2 text-[#141414] hover:text-black"
                  >
                    Terms of Service
                  </a>{' '}
                  and acknowledge the{' '}
                  <a
                    href="/privacy-policy"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenLegal('privacy');
                    }}
                    className="underline underline-offset-2 text-[#141414] hover:text-black"
                  >
                    Privacy Policy
                  </a>
                  .
                </p>
              </div>

              <p className="mt-5 text-[12.5px] text-[#666666] min-h-[18px]">
                {NODE_NOTES[activeNode]}
              </p>
            </div>
          </div>

          {/* RIGHT FLOWCHART RAIL */}
          <div className="hidden lg:flex flex-col justify-between items-end pt-20 pb-8">
            <button
              ref={strategistRef}
              type="button"
              onClick={() => setActiveNode('strategist')}
              style={{ transform: 'rotate(-1.4deg)' }}
              className={`relative w-full text-left flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-3.5 border transition-all duration-150 shadow-[0_14px_34px_rgba(15,23,42,0.07)] cursor-pointer ${
                activeNode === 'strategist'
                  ? 'border-[#8b5cf6]/55 ring-2 ring-[#8b5cf6]/15'
                  : 'border-black/[0.08] hover:border-black/25'
              }`}
            >
              <span className="absolute left-1/2 -top-1 -translate-x-1/2 w-2 h-2 rounded-full bg-[#6366f1] ring-2 ring-white" />
              <span className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 rounded-full bg-[#06b6d4] ring-2 ring-white" />
              <span className="w-8 h-8 rounded-full bg-white border border-black/[0.08] shadow-xs flex items-center justify-center shrink-0">
                <StripeIcon className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <span className="inline-block rounded bg-[#fde047] px-2 py-0.5 text-[11px] font-medium text-[#422006]">
                  Pricing Strategist
                </span>
                <div className="mt-1 text-[12px] text-[#404040] leading-snug">
                  Sales & launch readiness
                </div>
              </div>
            </button>

            {/* Right-Middle Slack Approval Node */}
            <div className="w-full flex justify-end pr-2">
              <div
                ref={slackRef}
                className="relative flex items-center justify-center w-9 h-9 rounded-full bg-white border border-[#14b8a6]/35 shadow-xs"
                aria-hidden="true"
              >
                <span className="absolute left-1/2 -top-1 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#14b8a6]" />
                <span className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                <SlackIcon className="w-4 h-4" />
              </div>
            </div>

            {/* Bottom-Right Launched Card */}
            <div className="w-full flex justify-center">
              <button
                ref={launchedRef}
                type="button"
                onClick={() => setActiveNode('launched')}
                style={{ transform: 'rotate(-1.4deg)' }}
                className={`relative h-[56px] inline-flex items-center gap-2.5 rounded-2xl bg-white px-4 xl:px-5 border transition-all duration-150 shadow-[0_14px_34px_rgba(15,23,42,0.07)] cursor-pointer ${
                  activeNode === 'launched'
                    ? 'border-[#10b981]/55 ring-2 ring-[#10b981]/15'
                    : 'border-black/[0.08] hover:border-black/25'
                }`}
              >
                <span className="absolute left-1/2 -top-1 -translate-x-1/2 w-2 h-2 rounded-full bg-[#10b981] ring-2 ring-white" />
                <span className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                <span className="w-7 h-7 rounded-full bg-[#10b981] text-white flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                </span>
                <span className="text-[16px] xl:text-[17px] font-medium tracking-[-0.015em] text-[#141414] whitespace-nowrap">
                  Venture launched!
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Tablet & Mobile Clean Horizontal Multicolor Flowchart */}
        <div className="mt-8 lg:hidden flex flex-col items-center">
          <div className="w-full max-w-md flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setActiveNode('planner')}
              className="flex-1 rounded-xl border border-[#f43f5e]/30 bg-white p-3.5 text-left shadow-xs"
            >
              <span className="inline-block rounded bg-[#86efac] px-2 py-0.5 text-[10.5px] font-medium text-[#14532d]">
                Launch Planner
              </span>
              <div className="mt-1.5 text-[13.5px] font-medium text-[#141414]">
                Launch venture in 4 weeks
              </div>
            </button>

            <div className="w-10 h-0.5 rounded-full bg-gradient-to-r from-[#f97316] via-[#8b5cf6] to-[#10b981] shrink-0" />

            <button
              type="button"
              onClick={() => setActiveNode('launched')}
              className="flex-1 rounded-xl border border-[#10b981]/30 bg-white p-3.5 text-left shadow-xs flex flex-col justify-between"
            >
              <span className="w-6 h-6 rounded-full bg-[#10b981] text-white flex items-center justify-center">
                <Check className="w-3.5 h-3.5" />
              </span>
              <div className="mt-1.5 text-[13.5px] font-medium text-[#141414]">
                Venture launched!
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
