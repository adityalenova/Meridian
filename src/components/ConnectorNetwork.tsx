import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  AnthropicIcon,
  AsanaIcon,
  ConfluenceIcon,
  DriveIcon,
  DropboxIcon,
  GitHubIcon,
  GmailIcon,
  HubSpotIcon,
  LinearIcon,
  MeridianMark,
  NotionIcon,
  SharePointIcon,
  SheetsIcon,
  SlackIcon,
  SnowflakeIcon,
  StripeIcon,
  TeamsIcon,
  ZendeskIcon,
} from './BrandMark';

type DepthTier = 'near' | 'mid' | 'far';

interface ConnectorNode {
  id: string;
  name: string;
  category: string;
  summary: string;
  x: number;
  y: number;
  depth: DepthTier;
  actions: string[];
  icon: (className: string) => ReactNode;
}

interface DirectoryItem {
  id: string;
  name: string;
  category: string;
  description: string;
  actions: string[];
}

const CONNECTOR_NODES: ConnectorNode[] = [
  {
    id: 'anthropic',
    name: 'Anthropic',
    category: 'Models',
    summary: 'Governed frontier reasoning routed through organization policy boundaries.',
    x: 45,
    y: 9,
    depth: 'far',
    actions: ['Run structured extraction', 'Enforce guardrail prompt', 'Stream audit token count'],
    icon: (cls) => <AnthropicIcon className={cls} />,
  },
  {
    id: 'stripe',
    name: 'Stripe',
    category: 'Finance',
    summary: 'Real-time venture revenue, payouts, and dispute webhooks.',
    x: 36,
    y: 20,
    depth: 'mid',
    actions: ['Reconcile payouts', 'Flag failed invoice', 'Track venture MRR'],
    icon: (cls) => <StripeIcon className={cls} />,
  },
  {
    id: 'linear',
    name: 'Linear',
    category: 'Engineering',
    summary: 'Issue triage, cycle velocity, and customer feedback links.',
    x: 68,
    y: 23,
    depth: 'far',
    actions: ['Link feedback item', 'Create bug ticket', 'Track cycle scope'],
    icon: (cls) => <LinearIcon className={cls} />,
  },
  {
    id: 'asana',
    name: 'Asana',
    category: 'Operations',
    summary: 'Cross-venture sprint milestones, bug escalations, and task handoffs.',
    x: 86,
    y: 22,
    depth: 'mid',
    actions: ['Create gap task', 'Assign sprint owner', 'Sync milestone status'],
    icon: (cls) => <AsanaIcon className={cls} />,
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Engineering',
    summary: 'Pull requests, deployment gates, and repository permissions.',
    x: 9,
    y: 34,
    depth: 'mid',
    actions: ['Triage issue', 'Summarize PR diff', 'Audit deploy checks'],
    icon: (cls) => <GitHubIcon className={cls} />,
  },
  {
    id: 'gmail',
    name: 'Gmail',
    category: 'Email',
    summary: 'Inbound vendor invoices, customer threads, and triage routing.',
    x: 25,
    y: 38,
    depth: 'near',
    actions: ['Parse invoice PDF', 'Draft reply', 'Route by domain'],
    icon: (cls) => <GmailIcon className={cls} />,
  },
  {
    id: 'confluence',
    name: 'Confluence',
    category: 'Knowledge',
    summary: 'Architecture RFCs, postmortems, and engineering runbooks.',
    x: 64,
    y: 44,
    depth: 'mid',
    actions: ['Publish postmortem', 'Link incident thread', 'Update runbook'],
    icon: (cls) => <ConfluenceIcon className={cls} />,
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    category: 'CRM',
    summary: 'Pipeline forecasting, deal alerts, and portfolio GTM sync.',
    x: 29,
    y: 55,
    depth: 'near',
    actions: ['Update deal stage', 'Score inbound lead', 'Alert account owner'],
    icon: (cls) => <HubSpotIcon className={cls} />,
  },
  {
    id: 'zendesk',
    name: 'Zendesk',
    category: 'Support',
    summary: 'Ticket escalation, SLA monitors, and refund guardrails.',
    x: 20,
    y: 66,
    depth: 'mid',
    actions: ['Mask customer PII', 'Route refund ticket', 'Page on-call lead'],
    icon: (cls) => <ZendeskIcon className={cls} />,
  },
  {
    id: 'notion',
    name: 'Notion',
    category: 'Knowledge',
    summary: 'Venture playbooks, board memos, and indexed SOPs.',
    x: 75,
    y: 55,
    depth: 'near',
    actions: ['Search wiki pages', 'Update venture brief', 'Log decision'],
    icon: (cls) => <NotionIcon className={cls} />,
  },
  {
    id: 'dropbox',
    name: 'Dropbox',
    category: 'Storage',
    summary: 'Diligence data rooms and signed vendor agreements.',
    x: 87,
    y: 47,
    depth: 'mid',
    actions: ['Watch diligence folder', 'Archive signed PDF', 'Audit external links'],
    icon: (cls) => <DropboxIcon className={cls} />,
  },
  {
    id: 'drive',
    name: 'Google Drive',
    category: 'Storage',
    summary: 'Shared receipts, audit packs, and board reporting folders.',
    x: 46,
    y: 69,
    depth: 'near',
    actions: ['Index receipts', 'Sync permissions', 'Export board pack'],
    icon: (cls) => <DriveIcon className={cls} />,
  },
  {
    id: 'sheets',
    name: 'Google Sheets',
    category: 'Data',
    summary: 'Live ledgers, cost lines, and month-end reconciliation.',
    x: 42,
    y: 80,
    depth: 'mid',
    actions: ['Read ledger range', 'Append variance row', 'Flag overruns'],
    icon: (cls) => <SheetsIcon className={cls} />,
  },
  {
    id: 'slack',
    name: 'Slack',
    category: 'Messaging',
    summary: 'Channel summaries, executive alerts, and approval flows.',
    x: 38,
    y: 90,
    depth: 'near',
    actions: ['Post summary', 'Create approval thread', 'Listen to mentions'],
    icon: (cls) => <SlackIcon className={cls} />,
  },
  {
    id: 'snowflake',
    name: 'Snowflake',
    category: 'Warehouse',
    summary: 'Governed warehouse queries across venture cohorts.',
    x: 68,
    y: 80,
    depth: 'mid',
    actions: ['Run governed query', 'Export cohort slice', 'Monitor burn rate'],
    icon: (cls) => <SnowflakeIcon className={cls} />,
  },
  {
    id: 'teams',
    name: 'Microsoft Teams',
    category: 'Messaging',
    summary: 'Cross-org notifications and leadership briefings.',
    x: 83,
    y: 72,
    depth: 'near',
    actions: ['Send leadership brief', 'Escalate SLA breach', 'Post weekly digest'],
    icon: (cls) => <TeamsIcon className={cls} />,
  },
  {
    id: 'sharepoint',
    name: 'SharePoint',
    category: 'Enterprise',
    summary: 'Controlled document vaults and compliance policies.',
    x: 75,
    y: 92,
    depth: 'far',
    actions: ['Sync policy docs', 'Verify retention tag', 'Index finance vault'],
    icon: (cls) => <SharePointIcon className={cls} />,
  },
];

const HUB_X = 50;
const HUB_Y = 50;

const PERIMETER_RAYS = [
  { x: 0, y: 6 },
  { x: 14, y: 2 },
  { x: 28, y: 0 },
  { x: 58, y: 0 },
  { x: 76, y: 2 },
  { x: 96, y: 8 },
  { x: 100, y: 24 },
  { x: 100, y: 40 },
  { x: 100, y: 59 },
  { x: 99, y: 82 },
  { x: 91, y: 99 },
  { x: 60, y: 100 },
  { x: 24, y: 100 },
  { x: 6, y: 94 },
  { x: 0, y: 78 },
  { x: 0, y: 62 },
  { x: 0, y: 48 },
  { x: 0, y: 22 },
];

const DEPTH_STYLES: Record<
  DepthTier,
  { box: string; icon: string; parallax: number; opacity: string }
> = {
  near: {
    box: 'w-12 h-12 sm:w-14 sm:h-14 rounded-2xl shadow-[0_14px_30px_rgba(38,26,18,0.16)]',
    icon: 'w-6 h-6 sm:w-7 sm:h-7',
    parallax: 12,
    opacity: 'opacity-100',
  },
  mid: {
    box: 'w-10 h-10 sm:w-11 sm:h-11 rounded-xl shadow-[0_10px_22px_rgba(38,26,18,0.12)]',
    icon: 'w-5 h-5 sm:w-6 sm:h-6',
    parallax: 7,
    opacity: 'opacity-95',
  },
  far: {
    box: 'w-8 h-8 sm:w-9 sm:h-9 rounded-lg shadow-[0_6px_14px_rgba(38,26,18,0.09)]',
    icon: 'w-4 h-4 sm:w-[18px] sm:h-[18px]',
    parallax: 3,
    opacity: 'opacity-80',
  },
};

const DIRECTORY_CATEGORIES = [
  'All',
  'Messaging',
  'Finance',
  'Engineering',
  'Storage',
  'Data',
  'CRM',
  'Knowledge',
];

function getIconForDirectoryId(id: string) {
  const match = CONNECTOR_NODES.find((node) => node.id === id);
  if (match) return match.icon('w-5 h-5');
  return <MeridianMark className="w-5 h-5 text-[#141414]" />;
}

export function ConnectorNetwork() {
  const [selectedId, setSelectedId] = useState<string>('slack');
  const [pointer, setPointer] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [directoryItems, setDirectoryItems] = useState<DirectoryItem[]>([]);
  const [totalCatalogCount, setTotalCatalogCount] = useState(1140);
  const [loadingDirectory, setLoadingDirectory] = useState(false);

  const selected = useMemo(
    () => CONNECTOR_NODES.find((node) => node.id === selectedId) ?? CONNECTOR_NODES[0],
    [selectedId],
  );

  // Subtle auto-cycle across highlighted connectors when directory modal is closed
  useEffect(() => {
    if (directoryOpen) return;
    const spotlightOrder = ['slack', 'gmail', 'github', 'notion', 'stripe', 'snowflake'];
    const timer = window.setInterval(() => {
      setSelectedId((current) => {
        const idx = spotlightOrder.indexOf(current);
        return spotlightOrder[(idx + 1) % spotlightOrder.length];
      });
    }, 5200);
    return () => window.clearInterval(timer);
  }, [directoryOpen]);

  // Fetch live connector catalog from Express /api/connectors when explorer is open
  useEffect(() => {
    if (!directoryOpen) return;
    const controller = new AbortController();
    setLoadingDirectory(true);

    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (activeCategory !== 'All') params.set('category', activeCategory);

    fetch(`/api/connectors?${params.toString()}`, { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => {
        setDirectoryItems(Array.isArray(data.connectors) ? data.connectors : []);
        if (typeof data.totalCount === 'number') setTotalCatalogCount(data.totalCount);
        setLoadingDirectory(false);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setLoadingDirectory(false);
      });

    return () => controller.abort();
  }, [directoryOpen, searchQuery, activeCategory]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  return (
    <section
      id="connectors"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointer({ x: 0, y: 0 })}
      className="relative overflow-hidden py-20 sm:py-28 px-5 sm:px-8"
      style={{
        backgroundColor: '#d9c5b4',
        backgroundImage: [
          'radial-gradient(ellipse 55% 45% at 50% 56%, rgba(255, 248, 240, 0.72) 0%, rgba(255, 248, 240, 0) 70%)',
          'radial-gradient(ellipse 75% 65% at 12% 38%, rgba(162, 126, 98, 0.65) 0%, rgba(162, 126, 98, 0) 68%)',
          'radial-gradient(ellipse 70% 60% at 88% 28%, rgba(244, 232, 221, 0.85) 0%, rgba(244, 232, 221, 0) 68%)',
          'radial-gradient(ellipse 80% 70% at 65% 88%, rgba(182, 148, 122, 0.55) 0%, rgba(182, 148, 122, 0) 72%)',
          'linear-gradient(155deg, #efe4d9 0%, #cfb39d 48%, #bda089 100%)',
        ].join(', '),
      }}
    >
      {/* Subtle silk fabric weave sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30 mix-blend-soft-light"
        style={{
          backgroundImage:
            'repeating-linear-gradient(125deg, rgba(255,255,255,0.18) 0px, rgba(255,255,255,0.18) 1px, transparent 1px, transparent 6px)',
        }}
      />

      {/* Section Title */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="text-[clamp(1.9rem,4vw,3.15rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#231912] max-w-xl mx-auto">
          Connected to what you already run
        </h2>
        <p className="mt-4 text-[15px] sm:text-[17px] leading-[1.55] text-[#4b3b2f] max-w-md mx-auto">
          1,100+ connectors, plus custom connectors for your internal systems
        </p>
      </div>

      {/* Radial 3D Depth Constellation */}
      <div className="relative z-10 max-w-4xl mx-auto mt-8 sm:mt-10 h-[470px] sm:h-[550px]">
        {/* Radiating Spoke Lines & Active Data Pulse */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="spokeGlow" cx="50%" cy="50%" r="52%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="65%" stopColor="#ffffff" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft perimeter atmospheric rays */}
          {PERIMETER_RAYS.map((ray, idx) => (
            <line
              key={`ray-${idx}`}
              x1={HUB_X}
              y1={HUB_Y}
              x2={ray.x}
              y2={ray.y}
              stroke="url(#spokeGlow)"
              strokeWidth="0.16"
            />
          ))}

          {/* Direct connector spokes */}
          {CONNECTOR_NODES.map((node) => {
            const isSelected = selectedId === node.id;
            return (
              <line
                key={`line-${node.id}`}
                x1={HUB_X}
                y1={HUB_Y}
                x2={node.x}
                y2={node.y}
                stroke="#ffffff"
                strokeOpacity={isSelected ? '0.92' : '0.36'}
                strokeWidth={isSelected ? '0.32' : '0.18'}
              />
            );
          })}

          {/* Traveling signal packet along active spoke */}
          <circle r="0.55" fill="#ffffff">
            <animateMotion
              dur="1.6s"
              repeatCount="indefinite"
              path={`M ${selected.x} ${selected.y} L ${HUB_X} ${HUB_Y}`}
            />
          </circle>
          <circle r="0.45" fill="#ffffff" fillOpacity="0.8">
            <animateMotion
              dur="2.1s"
              repeatCount="indefinite"
              path={`M ${HUB_X} ${HUB_Y} L ${selected.x} ${selected.y}`}
            />
          </circle>
        </svg>

        {/* Central Elevated Meridian Hub */}
        <div
          className="absolute z-20 transition-transform duration-300 ease-out"
          style={{
            left: `${HUB_X}%`,
            top: `${HUB_Y}%`,
            transform: `translate(calc(-50% + ${pointer.x * 4}px), calc(-50% + ${pointer.y * 4}px))`,
          }}
        >
          <div className="relative flex items-center justify-center">
            <div className="absolute w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-white/30 blur-xl" />
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white shadow-[0_24px_54px_rgba(38,26,18,0.24)] flex items-center justify-center ring-[10px] ring-white/25">
              <MeridianMark className="w-8 h-8 sm:w-10 sm:h-10 text-[#141414]" />
            </div>
          </div>
        </div>

        {/* Depth-Layered Floating Connector Tiles */}
        {CONNECTOR_NODES.map((node) => {
          const isSelected = selectedId === node.id;
          const style = DEPTH_STYLES[node.depth];
          const shiftX = pointer.x * style.parallax;
          const shiftY = pointer.y * style.parallax;

          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              title={`${node.name} — ${node.category}`}
              aria-label={`Inspect ${node.name} connector`}
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
                transform: `translate(calc(-50% + ${shiftX}px), calc(-50% + ${shiftY}px)) scale(${
                  isSelected ? 1.14 : 1
                })`,
              }}
              className={`absolute z-20 bg-white/95 backdrop-blur-xs flex items-center justify-center transition-all duration-300 ease-out cursor-pointer hover:scale-110 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#231912] ${
                style.box
              } ${style.opacity} ${
                isSelected
                  ? 'ring-2 ring-[#231912] opacity-100 z-30'
                  : 'border border-white/75'
              }`}
            >
              {node.icon(style.icon)}
            </button>
          );
        })}
      </div>

      {/* Interactive Inspector Card + Explorer Trigger */}
      <div className="relative z-20 max-w-2xl mx-auto mt-4">
        <div className="rounded-2xl bg-white/90 backdrop-blur-md border border-white/80 p-4 sm:px-5 sm:py-4 shadow-[0_18px_40px_rgba(38,26,18,0.12)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-white border border-black/[0.07] shadow-xs flex items-center justify-center shrink-0">
              {selected.icon('w-6 h-6')}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[14px] font-semibold text-[#1f1610]">
                <span>{selected.name}</span>
                <span aria-hidden="true" className="text-[#8a7564]">
                  ·
                </span>
                <span className="font-normal text-[12.5px] text-[#6d594a]">
                  {selected.category}
                </span>
              </div>
              <p className="text-[13px] text-[#4e3f34] mt-0.5 leading-snug">
                {selected.summary}
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-[#786354]">
                {selected.actions.map((action, idx) => (
                  <span key={action} className="inline-flex items-center gap-2">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span>{action}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setDirectoryOpen(true)}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#231912] text-white text-[13px] font-medium hover:bg-[#38291e] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Explore connectors</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Live /api/connectors Directory Modal */}
      {directoryOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="connector-directory-title"
        >
          <div className="w-full max-w-2xl max-h-[85vh] rounded-2xl bg-white text-[#141414] border border-black/[0.08] shadow-2xl flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-black/[0.06] flex items-center justify-between gap-4">
              <div>
                <h3
                  id="connector-directory-title"
                  className="text-[18px] font-semibold tracking-tight text-[#141414]"
                >
                  Connector directory
                </h3>
                <p className="text-[12.5px] text-[#666666] tabular-nums">
                  {totalCatalogCount.toLocaleString()}+ verified integrations & custom REST/GraphQL adapters
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDirectoryOpen(false)}
                aria-label="Close connector directory"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#525252] hover:bg-neutral-100 hover:text-[#141414] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:px-6 border-b border-black/[0.06] space-y-3 bg-[#fafafa]">
              <div className="relative">
                <Search className="w-4 h-4 text-[#737373] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Slack, Stripe, Snowflake, Asana..."
                  className="w-full rounded-xl border border-black/[0.1] bg-white pl-10 pr-4 py-2.5 text-[13.5px] text-[#141414] placeholder:text-[#a3a3a3] focus:outline-none focus:ring-2 focus:ring-[#141414]/15"
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                {DIRECTORY_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-3 py-1.5 rounded-lg text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      activeCategory === category
                        ? 'bg-[#141414] text-white'
                        : 'bg-white border border-black/[0.08] text-[#525252] hover:text-[#141414]'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto flex-1">
              {loadingDirectory ? (
                <div className="py-12 text-center text-[13.5px] text-[#737373]">
                  Loading connectors...
                </div>
              ) : directoryItems.length === 0 ? (
                <div className="py-12 text-center text-[13.5px] text-[#737373]">
                  No connectors matched “{searchQuery}”. Custom REST & GraphQL connectors can be added in minutes.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {directoryItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        if (CONNECTOR_NODES.some((n) => n.id === item.id)) {
                          setSelectedId(item.id);
                        }
                        setDirectoryOpen(false);
                      }}
                      className="text-left rounded-xl border border-black/[0.08] bg-white hover:border-black/25 hover:shadow-xs p-3.5 transition-all cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg border border-black/[0.06] bg-[#fafafa] flex items-center justify-center shrink-0">
                          {getIconForDirectoryId(item.id)}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-[13.5px] font-semibold text-[#141414]">
                            <span>{item.name}</span>
                            <span aria-hidden="true" className="text-[#a3a3a3]">
                              ·
                            </span>
                            <span className="text-[11.5px] font-normal text-[#737373]">
                              {item.category}
                            </span>
                          </div>
                        </div>
                      </div>
                      <p className="mt-2 text-[12px] text-[#525252] leading-relaxed">
                        {item.description}
                      </p>
                      <div className="mt-2.5 text-[11px] text-[#737373] truncate">
                        {item.actions.join(' · ')}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
