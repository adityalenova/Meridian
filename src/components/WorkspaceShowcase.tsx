import { useState } from 'react';
import { ArrowUp, Paperclip, Check } from 'lucide-react';
import {
  AsanaIcon,
  DriveIcon,
  GmailIcon,
  MeridianMark,
  SheetsIcon,
  SlackIcon,
  ZendeskIcon,
} from './BrandMark';

type ShowcaseMode = 'apps' | 'agents' | 'workflows';

const MODES: ShowcaseMode[] = ['apps', 'agents', 'workflows'];

const COST_LINES = [
  { name: 'Marketing', spent: '₹2,64,000', budget: '₹2,30,000', variance: '+₹34,000', over: true },
  { name: 'Packaging', spent: '₹1,82,000', budget: '₹1,60,000', variance: '+₹22,000', over: true },
  { name: 'Logistics', spent: '₹2,18,000', budget: '₹2,02,000', variance: '+₹16,000', over: true },
  { name: 'Support', spent: '₹1,30,000', budget: '₹1,30,000', variance: 'On budget', over: false },
];

export function WorkspaceShowcase() {
  const [activeMode, setActiveMode] = useState<ShowcaseMode>('apps');
  const [flaggedCostLines, setFlaggedCostLines] = useState(false);
  const [triageCompletedCount, setTriageCompletedCount] = useState(0);
  const [isTriageRunning, setIsTriageRunning] = useState(false);
  const [workflowState, setWorkflowState] = useState<'idle' | 'running' | 'done'>('idle');

  const activeIndex = MODES.indexOf(activeMode);

  const sectionBg: Record<ShowcaseMode, string> = {
    apps: 'radial-gradient(ellipse 80% 60% at 50% 65%, #d6e4eb 0%, #eef4f7 58%, #ffffff 100%)',
    agents: 'radial-gradient(ellipse 80% 60% at 50% 65%, #ebd8ca 0%, #f5ece5 58%, #ffffff 100%)',
    workflows: 'radial-gradient(ellipse 80% 60% at 50% 65%, #d9e2cc 0%, #eef2e7 58%, #ffffff 100%)',
  };

  const handleRunTriage = () => {
    if (isTriageRunning) return;
    if (triageCompletedCount === 4) {
      setTriageCompletedCount(0);
      return;
    }
    setIsTriageRunning(true);
    setTriageCompletedCount(1);
    setTimeout(() => setTriageCompletedCount(2), 350);
    setTimeout(() => setTriageCompletedCount(3), 700);
    setTimeout(() => {
      setTriageCompletedCount(4);
      setIsTriageRunning(false);
    }, 1050);
  };

  const handleRunWorkflow = () => {
    if (workflowState === 'running') return;
    setWorkflowState('running');
    setTimeout(() => {
      setWorkflowState('done');
    }, 1100);
  };

  return (
    <section
      id="solutions"
      className="relative py-20 sm:py-28 overflow-hidden transition-all duration-500"
      style={{ background: sectionBg[activeMode] }}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* Balanced two-line headline with baseline-aligned interactive mode highlights */}
        <h2 className="text-center text-[clamp(1.65rem,3.3vw,2.85rem)] font-medium leading-[1.18] tracking-[-0.025em] text-[#141414] max-w-4xl mx-auto [text-wrap:initial]">
          Start with ready-made{' '}
          <button
            type="button"
            onClick={() => setActiveMode('apps')}
            className={`inline p-0 m-0 align-baseline font-medium leading-[inherit] cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:underline underline-offset-4 ${
              activeMode === 'apps'
                ? 'text-[#0284c7]'
                : 'text-[#141414] hover:text-[#0284c7]'
            }`}
          >
            apps
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => setActiveMode('agents')}
            className={`inline p-0 m-0 align-baseline font-medium leading-[inherit] cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:underline underline-offset-4 ${
              activeMode === 'agents'
                ? 'text-[#b45309]'
                : 'text-[#141414] hover:text-[#b45309]'
            }`}
          >
            agents
          </button>
          <br className="hidden sm:block" />{' '}
          and{' '}
          <button
            type="button"
            onClick={() => setActiveMode('workflows')}
            className={`inline p-0 m-0 align-baseline font-medium leading-[inherit] cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:underline underline-offset-4 ${
              activeMode === 'workflows'
                ? 'text-[#4d7c0f]'
                : 'text-[#141414] hover:text-[#4d7c0f]'
            }`}
          >
            workflows
          </button>
          , or build your own
        </h2>
      </div>

      {/* Carousel viewport with peeking adjacent cards matching Screenshots 2, 3, 8 */}
      <div className="relative mt-12 sm:mt-14 w-full overflow-hidden py-4">
        <div className="max-w-[540px] mx-auto px-4 sm:px-0">
          <div
            className="flex items-stretch transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              transform: `translateX(calc(${-activeIndex * 100}% - ${activeIndex * 24}px))`,
              gap: '24px',
            }}
          >
            {/* Slide 1: Apps */}
            <div
              onClick={() => activeMode !== 'apps' && setActiveMode('apps')}
              className={`w-full shrink-0 transition-opacity duration-300 ${
                activeMode === 'apps' ? 'opacity-100' : 'opacity-65 hover:opacity-85 cursor-pointer'
              }`}
            >
              <div className="w-full rounded-2xl bg-[#f8f8f8] border border-black/[0.08] shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12)] overflow-hidden flex flex-col h-full">
                {/* Window bar */}
                <div className="h-10 px-4 bg-[#f3f3f3] border-b border-black/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8]" />
                  </div>
                  <span className="text-[12px] font-medium text-[#525252]">Apps</span>
                  <div className="w-10" />
                </div>

                <div className="p-4 sm:p-5 bg-white flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-[17px] font-semibold tracking-tight text-[#141414]">
                        Budget vs spend
                      </h3>
                      {flaggedCostLines && (
                        <span className="text-[11px] font-medium text-[#dc2626] tabular-nums">
                          3 lines flagged
                        </span>
                      )}
                    </div>

                    {/* 3 KPI blocks */}
                    <div className="mt-3.5 grid grid-cols-3 gap-2.5">
                      <div className="rounded-xl border border-black/[0.07] bg-[#fafafa] p-2.5">
                        <div className="text-[11px] text-[#737373]">Budget</div>
                        <div className="mt-1 text-[14px] sm:text-[15px] font-semibold text-[#141414] tabular-nums">
                          ₹7,22,000
                        </div>
                        <div className="mt-0.5 text-[10px] text-[#737373]">4 cost lines</div>
                      </div>
                      <div className="rounded-xl border border-black/[0.07] bg-[#fafafa] p-2.5">
                        <div className="text-[11px] text-[#737373]">Spent</div>
                        <div className="mt-1 text-[14px] sm:text-[15px] font-semibold text-[#141414] tabular-nums">
                          ₹7,94,000
                        </div>
                        <div className="mt-0.5 text-[10px] font-medium text-[#dc2626] tabular-nums">
                          110% of budget
                        </div>
                      </div>
                      <div className="rounded-xl border border-black/[0.07] bg-[#fafafa] p-2.5">
                        <div className="text-[11px] text-[#737373]">Over budget</div>
                        <div className="mt-1 text-[14px] sm:text-[15px] font-semibold text-[#dc2626] tabular-nums">
                          ₹72,000
                        </div>
                        <div className="mt-0.5 text-[10px] text-[#737373] tabular-nums">
                          3 of 4 lines over
                        </div>
                      </div>
                    </div>

                    {/* Step Area Chart */}
                    <div className="mt-3.5 rounded-xl border border-black/[0.07] bg-white p-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-medium text-[#404040]">
                          Spend vs budget
                        </span>
                        <span className="text-[10px] font-medium text-[#dc2626] bg-red-50/80 px-2 py-0.5 rounded">
                          Crossed budget on 24 Nov
                        </span>
                      </div>

                      <svg
                        viewBox="0 0 360 95"
                        className="w-full h-24 overflow-visible"
                        aria-label="Spend vs budget step chart"
                      >
                        <defs>
                          <linearGradient id="spendAreaGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.24" />
                            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.02" />
                          </linearGradient>
                        </defs>
                        {/* Budget threshold dashed line */}
                        <line
                          x1="0"
                          y1="30"
                          x2="352"
                          y2="30"
                          stroke="#52525b"
                          strokeWidth="1.2"
                          strokeDasharray="3 3"
                        />
                        {/* Area under step curve */}
                        <path
                          d="M0 82 H42 V75 H86 V67 H132 V59 H178 V49 H224 V38 H266 V24 H312 V20 H352 V82 Z"
                          fill="url(#spendAreaGrad)"
                        />
                        {/* Blue step line up to crossing */}
                        <path
                          d="M0 82 H42 V75 H86 V67 H132 V59 H178 V49 H224 V38 H266 V30"
                          fill="none"
                          stroke="#2563eb"
                          strokeWidth="1.75"
                        />
                        {/* Red step line after crossing budget */}
                        <path
                          d="M266 30 V24 H312 V20 H352"
                          fill="none"
                          stroke="#dc2626"
                          strokeWidth="1.75"
                        />
                        {/* Crossing point */}
                        <circle cx="266" cy="30" r="3.5" fill="#dc2626" />
                        <circle
                          cx="266"
                          cy="30"
                          r="6.5"
                          fill="#dc2626"
                          fillOpacity="0.16"
                        />
                      </svg>

                      <div className="flex items-center justify-between text-[10px] text-[#737373] mt-1 tabular-nums">
                        <span>1 Nov</span>
                        <span>8 Nov</span>
                        <span>15 Nov</span>
                        <span>22 Nov</span>
                        <span>30 Nov</span>
                      </div>
                    </div>

                    {/* Cost lines list */}
                    <div className="mt-3 rounded-xl border border-black/[0.07] divide-y divide-black/[0.06] bg-white">
                      {COST_LINES.map((line) => (
                        <div
                          key={line.name}
                          className={`px-3 py-2 flex items-center justify-between text-[12px] transition-colors ${
                            flaggedCostLines && line.over
                              ? 'bg-red-50/70'
                              : 'bg-white'
                          }`}
                        >
                          <span className="font-medium text-[#262626]">{line.name}</span>
                          {flaggedCostLines ? (
                            <span
                              className={`text-[11px] font-medium tabular-nums ${
                                line.over ? 'text-[#dc2626]' : 'text-[#737373]'
                              }`}
                            >
                              {line.spent} · {line.variance}
                            </span>
                          ) : (
                            <span className="text-[11px] text-[#a3a3a3] tabular-nums">
                              {line.budget}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Interactive prompt box */}
                  <button
                    type="button"
                    onClick={() => setFlaggedCostLines((prev) => !prev)}
                    className="w-full rounded-xl border border-black/[0.08] bg-[#fafafa] hover:bg-[#f3f4f6] px-3 py-2.5 flex items-center justify-between gap-2 text-left transition-colors cursor-pointer"
                    aria-label="Toggle cost line variance flags"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Paperclip className="w-3.5 h-3.5 text-[#737373] shrink-0" />
                      <span className="text-[12px] text-[#404040] truncate">
                        {flaggedCostLines
                          ? 'Cost lines over budget highlighted'
                          : 'Flag the cost lines that are over'}
                      </span>
                    </div>
                    <span className="w-7 h-7 rounded-lg bg-[#141414] text-white flex items-center justify-center shrink-0">
                      {flaggedCostLines ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <ArrowUp className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Slide 2: Agents */}
            <div
              onClick={() => activeMode !== 'agents' && setActiveMode('agents')}
              className={`w-full shrink-0 transition-opacity duration-300 ${
                activeMode === 'agents' ? 'opacity-100' : 'opacity-65 hover:opacity-85 cursor-pointer'
              }`}
            >
              <div className="w-full rounded-2xl bg-[#f8f8f8] border border-black/[0.08] shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12)] overflow-hidden flex flex-col h-full">
                <div className="h-10 px-4 bg-[#f3f3f3] border-b border-black/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8]" />
                  </div>
                  <span className="text-[12px] font-medium text-[#525252]">Agents</span>
                  <div className="w-10" />
                </div>

                <div className="p-4 sm:p-5 bg-white flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <h3 className="text-[17px] font-semibold tracking-tight text-[#141414]">
                          Product triage
                        </h3>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#15803d] bg-[#ecfdf3] px-2 py-0.5 rounded-md">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a]" />
                          {triageCompletedCount === 4 ? 'Completed' : 'Running'}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3.5 flex items-center justify-between text-[11px]">
                      <span className="font-medium text-[#404040]">Handoffs</span>
                      <span className="text-[#737373] tabular-nums">
                        {triageCompletedCount} of 4 done
                      </span>
                    </div>

                    {/* Handoffs 2x2 grid */}
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {[
                        {
                          title: 'Summary posted',
                          sub: '#sprint-planning',
                          icon: <SlackIcon className="w-3.5 h-3.5" />,
                          doneAt: 1,
                        },
                        {
                          title: 'Dogfood list',
                          sub: 'Build 48 · Internal',
                          icon: <GmailIcon className="w-3.5 h-3.5" />,
                          doneAt: 2,
                        },
                        {
                          title: 'Bugs reported',
                          sub: 'Asana · Bug reports',
                          icon: <AsanaIcon className="w-3.5 h-3.5" />,
                          doneAt: 3,
                        },
                        {
                          title: 'Tech debt logged',
                          sub: 'Tech debt tracker',
                          icon: <SheetsIcon className="w-3.5 h-3.5" />,
                          doneAt: 4,
                        },
                      ].map((item) => {
                        const isDone = triageCompletedCount >= item.doneAt;
                        return (
                          <div
                            key={item.title}
                            className={`rounded-xl border px-2.5 py-2 flex items-center gap-2 transition-colors ${
                              isDone
                                ? 'border-emerald-200 bg-emerald-50/40'
                                : 'border-black/[0.06] bg-[#fafafa]'
                            }`}
                          >
                            <div className="w-6 h-6 rounded-md bg-white border border-black/[0.06] flex items-center justify-center shrink-0">
                              {item.icon}
                            </div>
                            <div className="min-w-0">
                              <div className="text-[11px] font-medium text-[#262626] truncate">
                                {item.title}
                              </div>
                              <div className="text-[10px] text-[#737373] truncate">
                                {item.sub}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Agents Pipeline Box */}
                    <div className="mt-3 rounded-xl border border-black/[0.07] bg-[#fafafa] p-3">
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { label: 'Reader', tone: 'text-[#b45309] border-[#e7d3c4] bg-[#fdf8f4]' },
                          { label: 'Tagger', tone: 'text-[#0284c7] border-[#cde3f0] bg-[#f4fafe]' },
                          { label: 'Sorter', tone: 'text-[#15803d] border-[#cde5d4] bg-[#f3fbf6]' },
                        ].map((stage, i) => (
                          <div
                            key={stage.label}
                            className={`rounded-lg border px-2.5 py-1.5 flex items-center gap-1.5 text-[11px] font-medium transition-transform ${
                              stage.tone
                            } ${isTriageRunning && triageCompletedCount === i + 1 ? 'scale-[1.03]' : ''}`}
                          >
                            <MeridianMark className="w-3.5 h-3.5 shrink-0" />
                            <span>{stage.label}</span>
                          </div>
                        ))}
                      </div>

                      {/* Feedback chips cluster */}
                      <div className="mt-6 flex flex-wrap justify-center gap-1.5">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-black/[0.07] bg-white px-2.5 py-1 text-[10px] text-[#404040] shadow-xs">
                          <SlackIcon className="w-3 h-3" />
                          Export crashes...
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-black/[0.07] bg-white px-2.5 py-1 text-[10px] text-[#404040] shadow-xs">
                          <ZendeskIcon className="w-3 h-3" />
                          Onboarding fe...
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-black/[0.07] bg-white px-2.5 py-1 text-[10px] text-[#404040] shadow-xs">
                          <GmailIcon className="w-3 h-3" />
                          Bulk edit for ta...
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-black/[0.07] bg-white px-2.5 py-1 text-[10px] text-[#404040] shadow-xs">
                          <GmailIcon className="w-3 h-3" />
                          Add dark mod...
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-black/[0.07] bg-white px-2.5 py-1 text-[10px] text-[#404040] shadow-xs">
                          <ZendeskIcon className="w-3 h-3" />
                          Login loops aft...
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-black/[0.07] bg-white px-2.5 py-1 text-[10px] text-[#404040] shadow-xs">
                          <SlackIcon className="w-3 h-3" />
                          Search is painf...
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Prompt Bar */}
                  <button
                    type="button"
                    onClick={handleRunTriage}
                    className="w-full rounded-xl border border-black/[0.08] bg-[#fafafa] hover:bg-[#f3f4f6] px-3 py-2.5 flex items-center justify-between gap-2 text-left transition-colors cursor-pointer"
                    aria-label="Run product triage agent"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Paperclip className="w-3.5 h-3.5 text-[#737373] shrink-0" />
                      <span className="text-[12px] text-[#404040] truncate">
                        Sort today’s product feedback and hand each group...
                      </span>
                    </div>
                    <span className="w-7 h-7 rounded-lg bg-[#141414] text-white flex items-center justify-center shrink-0">
                      {triageCompletedCount === 4 ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <ArrowUp className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Slide 3: Workflows */}
            <div
              onClick={() => activeMode !== 'workflows' && setActiveMode('workflows')}
              className={`w-full shrink-0 transition-opacity duration-300 ${
                activeMode === 'workflows' ? 'opacity-100' : 'opacity-65 hover:opacity-85 cursor-pointer'
              }`}
            >
              <div className="w-full rounded-2xl bg-[#f8f8f8] border border-black/[0.08] shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12)] overflow-hidden flex flex-col h-full">
                <div className="h-10 px-4 bg-[#f3f3f3] border-b border-black/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8]" />
                  </div>
                  <span className="text-[12px] font-medium text-[#525252]">Workflows</span>
                  <div className="w-10" />
                </div>

                <div className="p-4 sm:p-5 bg-white flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[17px] font-semibold tracking-tight text-[#141414]">
                        Month-end report
                      </h3>
                      <span className="text-[11px] font-medium text-[#2563eb] bg-[#eff6ff] px-2.5 py-0.5 rounded-md">
                        Every Friday, 5 pm
                      </span>
                    </div>

                    {/* Dotted Node Graph */}
                    <div className="mt-3.5 relative rounded-xl border border-black/[0.07] workflow-grid bg-[#fafafa] p-4 min-h-[268px] flex items-center justify-between gap-2 overflow-hidden">
                      {/* Connecting curved paths SVG */}
                      <svg
                        viewBox="0 0 420 220"
                        className="pointer-events-none absolute inset-0 w-full h-full"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M128 44 C170 44, 156 110, 178 110"
                          fill="none"
                          stroke={workflowState !== 'idle' ? '#3b82f6' : '#cbd5e1'}
                          strokeWidth="1.4"
                        />
                        <path
                          d="M128 110 H178"
                          fill="none"
                          stroke={workflowState !== 'idle' ? '#3b82f6' : '#cbd5e1'}
                          strokeWidth="1.4"
                        />
                        <path
                          d="M128 176 C170 176, 156 110, 178 110"
                          fill="none"
                          stroke={workflowState !== 'idle' ? '#3b82f6' : '#cbd5e1'}
                          strokeWidth="1.4"
                        />
                        <path
                          d="M256 110 C282 110, 274 74, 304 74"
                          fill="none"
                          stroke={workflowState === 'done' ? '#16a34a' : '#cbd5e1'}
                          strokeWidth="1.4"
                        />
                        <path
                          d="M256 110 C282 110, 274 148, 304 148"
                          fill="none"
                          stroke={workflowState === 'done' ? '#16a34a' : '#cbd5e1'}
                          strokeWidth="1.4"
                        />
                      </svg>

                      {/* Left inputs */}
                      <div className="relative z-10 flex flex-col gap-5 w-[33%]">
                        <div className="rounded-xl border border-black/[0.08] bg-white px-2.5 py-2 shadow-xs">
                          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#141414]">
                            <GmailIcon className="w-3.5 h-3.5 shrink-0" />
                            <span>Gmail</span>
                          </div>
                          <div className="mt-0.5 text-[9.5px] text-[#737373] truncate">
                            Invoices from finance
                          </div>
                        </div>
                        <div className="rounded-xl border border-black/[0.08] bg-white px-2.5 py-2 shadow-xs">
                          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#141414]">
                            <DriveIcon className="w-3.5 h-3.5 shrink-0" />
                            <span>Drive</span>
                          </div>
                          <div className="mt-0.5 text-[9.5px] text-[#737373] truncate">
                            Receipts · September
                          </div>
                        </div>
                        <div className="rounded-xl border border-black/[0.08] bg-white px-2.5 py-2 shadow-xs">
                          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#141414]">
                            <SheetsIcon className="w-3.5 h-3.5 shrink-0" />
                            <span>Sheets</span>
                          </div>
                          <div className="mt-0.5 text-[9.5px] text-[#737373] truncate">
                            Ledger tab, FY26
                          </div>
                        </div>
                      </div>

                      {/* Center Meridian node */}
                      <div className="relative z-10 w-[30%]">
                        <div
                          className={`rounded-xl border bg-white px-3 py-2.5 shadow-sm transition-colors ${
                            workflowState === 'running'
                              ? 'border-blue-400 ring-2 ring-blue-100'
                              : workflowState === 'done'
                                ? 'border-emerald-400 ring-2 ring-emerald-100'
                                : 'border-black/[0.1]'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#141414]">
                            <MeridianMark className="w-3.5 h-3.5 text-[#141414] shrink-0" />
                            <span>Meridian</span>
                          </div>
                          <div className="mt-0.5 text-[9.5px] text-[#737373]">
                            Reconcile the month
                          </div>
                        </div>
                      </div>

                      {/* Right outputs */}
                      <div className="relative z-10 flex flex-col gap-7 w-[31%]">
                        <div className="rounded-xl border border-black/[0.08] bg-white px-2.5 py-2 shadow-xs">
                          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#141414]">
                            <SlackIcon className="w-3.5 h-3.5 shrink-0" />
                            <span>Slack</span>
                          </div>
                          <div className="mt-0.5 text-[9.5px] text-[#737373] truncate">
                            Summary to #finance
                          </div>
                        </div>
                        <div className="rounded-xl border border-black/[0.08] bg-white px-2.5 py-2 shadow-xs">
                          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#141414]">
                            <AsanaIcon className="w-3.5 h-3.5 shrink-0" />
                            <span>Asana</span>
                          </div>
                          <div className="mt-0.5 text-[9.5px] text-[#737373] truncate">
                            A task for each gap
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Prompt Bar */}
                  <button
                    type="button"
                    onClick={handleRunWorkflow}
                    className="w-full rounded-xl border border-black/[0.08] bg-[#fafafa] hover:bg-[#f3f4f6] px-3 py-2.5 flex items-center justify-between gap-2 text-left transition-colors cursor-pointer"
                    aria-label="Run month-end workflow"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Paperclip className="w-3.5 h-3.5 text-[#737373] shrink-0" />
                      <span className="text-[12px] text-[#404040]">
                        {workflowState === 'idle'
                          ? 'Run'
                          : workflowState === 'running'
                            ? 'Reconciling FY26 ledger...'
                            : 'Month-end summary dispatched'}
                      </span>
                    </div>
                    <span className="w-7 h-7 rounded-lg bg-[#141414] text-white flex items-center justify-center shrink-0">
                      {workflowState === 'done' ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <ArrowUp className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive segmented dot switcher matching screenshot */}
        <div className="mt-6 flex justify-center">
          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-black/[0.07]">
            {MODES.map((mode) => {
              const isActive = activeMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setActiveMode(mode)}
                  aria-label={`View ${mode} showcase`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive ? 'w-7 bg-[#141414]' : 'w-2 bg-[#737373]/50 hover:bg-[#525252]'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
