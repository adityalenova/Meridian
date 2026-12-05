import mcpArchitectureCover from '../assets/images/blog_mcp_architecture_1796479323093.jpg';
import financeCloseCover from '../assets/images/blog_finance_close_1796479322892.jpg';
import piiSecurityCover from '../assets/images/blog_pii_security_1796479325960.jpg';
import composableOpsCover from '../assets/images/blog_composable_ops_1796479325026.jpg';

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  authorName: string;
  authorRole: string;
  coverImage: string;
  coverAlt: string;
  paragraphs: string[];
  takeaways: string[];
}

export interface ForumReply {
  id: string;
  author: string;
  role: string;
  createdAt: string;
  body: string;
}

export interface ForumThread {
  id: string;
  category: 'MCP Connectors' | 'Workflows' | 'Governance' | 'Venture Ops';
  title: string;
  author: string;
  role: string;
  createdAt: string;
  upvotes: number;
  body: string;
  replies: ForumReply[];
}

export interface CommunityQuery {
  id: string;
  title: string;
  askedBy: string;
  topic: string;
  createdAt: string;
  status: 'Answered' | 'Open';
  question: string;
  answer?: string;
  answeredBy?: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'mcp-venture-bridge',
    slug: 'governing-mcp-connectors-across-ventures',
    title: 'How multi-venture organizations govern MCP connectors at scale',
    excerpt:
      'Connecting Claude, OpenAI, and internal tools across six portfolio companies without leaking credentials or bypassing spend caps.',
    category: 'Architecture',
    readTime: '6 min read',
    publishedAt: 'December 2, 2026',
    authorName: 'Ananya Deshmukh',
    authorRole: 'Principal Systems Architect',
    coverImage: mcpArchitectureCover,
    coverAlt: 'Minimalist brushed aluminum and smoked glass server monoliths in a sunlit concrete studio',
    paragraphs: [
      'When venture teams adopt coding assistants and autonomous workflow agents independently, permissions sprawl within weeks. One subsidiary stores personal API tokens in local scripts while another exposes production warehouses to unreviewed prompts.',
      'Meridian resolves this by placing every Model Context Protocol (MCP) server behind a central tenant boundary. Instead of issuing long-lived keys to individual builders, agents authenticate through scoped session policies tied directly to the active venture pod.',
      'Each outbound call—whether reading an invoice PDF from Gmail, querying Snowflake cohorts, or opening a Linear bug—passes through automated PII masking and real-time budget gates before execution completes.',
    ],
    takeaways: [
      'Isolate MCP tool credentials per venture workspace while managing guardrails centrally.',
      'Log every tool invocation to an append-only audit stream compatible with Splunk and SIEM tools.',
      'Enforce automatic approval pauses whenever monthly venture AI spend crosses defined thresholds.',
    ],
  },
  {
    id: 'month-end-close-automation',
    slug: 'month-end-reconciliation-in-fourteen-minutes',
    title: 'Month-end close in 14 minutes: automating multi-entity reconciliation',
    excerpt:
      'Inside Kestrel’s shift from manual Friday spreadsheet audits to an automated Gmail, Drive, Sheets, and Slack pipeline.',
    category: 'Case Study',
    readTime: '5 min read',
    publishedAt: 'November 24, 2026',
    authorName: 'Rohan Kulkarni',
    authorRole: 'VP of Venture Operations',
    coverImage: financeCloseCover,
    coverAlt: 'Minimalist travertine desk with fine architectural notebooks and metal stylus in morning light',
    paragraphs: [
      'Across high-velocity operating companies, month-end close traditionally stalls waiting for vendor receipts scattered across inboxes, shared Drive folders, and expense trackers.',
      'Using Meridian Workflows, Kestrel’s finance team stitched together an automated Friday 5 pm reconciliation loop: Gmail parses incoming vendor invoices, Drive indexes matching receipts, and Sheets cross-checks line items against approved purchase orders.',
      'Any variance exceeding 5% automatically routes to a Slack approval thread and creates an Asana follow-up task with the exact document reference attached—cutting manual close preparation from three days to fourteen minutes.',
    ],
    takeaways: [
      'Pair deterministic ledger math with multimodal receipt extraction rather than replacing spreadsheets.',
      'Keep CFO sign-off in existing Slack channels with one-click audit trail capture.',
      'Reuse the same workflow blueprint across newly incubated ventures on day one.',
    ],
  },
  {
    id: 'zero-egress-pii-guardrails',
    slug: 'zero-egress-pii-redaction-for-regulated-teams',
    title: 'Designing deterministic PII masking for regulated venture portfolios',
    excerpt:
      'Why prompt-level warnings fail under load—and how structural redaction protects customer records before model inference.',
    category: 'Security',
    readTime: '4 min read',
    publishedAt: 'November 12, 2026',
    authorName: 'Meera Krishnan',
    authorRole: 'Head of Trust & Compliance',
    coverImage: piiSecurityCover,
    coverAlt: 'Translucent fluted glass panels refracting light across dark obsidian slate',
    paragraphs: [
      'Relying on system instructions to ask an AI model not to repeat sensitive phone numbers, tax identifiers, or payment digits introduces unnecessary compliance risk.',
      'Meridian applies structural redaction at the connector boundary before payloads ever reach external model providers or team chat summaries. Sensitive spans are tokenized deterministically so downstream workflows still match records accurately without exposing raw values.',
      'Compliance leads can inspect redaction events in real time and export verifiable proofs across all portfolio entities from a single governance console.',
    ],
    takeaways: [
      'Mask personal identifiers deterministically prior to model inference.',
      'Restrict external email domains automatically for customer-facing support agents.',
      'Maintain immutable logs linking every automated action to its originating human policy.',
    ],
  },
  {
    id: 'composable-venture-ops',
    slug: 'composable-internal-software-for-lean-teams',
    title: 'Why lean venture teams replace fragmented SaaS with composable apps',
    excerpt:
      'How operators build bespoke budget trackers, stock reorder agents, and triage pipelines tailored to their exact unit economics.',
    category: 'Product',
    readTime: '7 min read',
    publishedAt: 'October 29, 2026',
    authorName: 'Devon Carter',
    authorRole: 'Product Lead, Meridian',
    coverImage: composableOpsCover,
    coverAlt: 'Precision-machined matte black and warm sandstone modular blocks on a daylight studio table',
    paragraphs: [
      'Off-the-shelf back-office software forces emerging ventures into rigid schemas that rarely match how their logistics, pricing, or support teams actually operate.',
      'Meridian turns existing spreadsheets, ticket queues, and warehouses into live internal apps and agents in minutes—without standing up separate microservices or maintenance backlogs.',
    ],
    takeaways: [
      'Start from real systems of record like Stripe, Zendesk, and Snowflake.',
      'Iterate on workflows weekly alongside changing operational priorities.',
    ],
  },
];

export const INITIAL_FORUM_THREADS: ForumThread[] = [
  {
    id: 'ft-1',
    category: 'MCP Connectors',
    title: 'Best pattern for sharing a read-only Snowflake MCP tool across 4 ventures?',
    author: 'Karthik Rao',
    role: 'Data Platform Lead',
    createdAt: '2 hours ago',
    upvotes: 24,
    body: 'We want Northstar and Kestrel analysts to query cohort tables through Claude and Gemini without cross-tenant data leakage. Should we bind row-level filters at the connector policy level?',
    replies: [
      {
        id: 'rep-1',
        author: 'Ananya Deshmukh',
        role: 'Meridian Team',
        createdAt: '1 hour ago',
        body: 'Yes—bind `tenant_id` in the Meridian connector policy template rather than inside the agent prompt. That guarantees Snowflake enforces isolation even if an operator changes prompts.',
      },
    ],
  },
  {
    id: 'ft-2',
    category: 'Workflows',
    title: 'Routing Stripe disputed charges to Slack + Zendesk with automatic evidence packs',
    author: 'Elena Rostova',
    role: 'FinOps Manager',
    createdAt: '6 hours ago',
    upvotes: 19,
    body: 'Built a workflow triggered on Stripe `charge.dispute.created` that pulls fulfillment logs from Courierly and posts a summary card in #risk-ops. Sharing our JSON schema here for others.',
    replies: [
      {
        id: 'rep-2',
        author: 'Marcus Chen',
        role: 'Operations Engineer',
        createdAt: '4 hours ago',
        body: 'Tried this pattern with Parcelpath webhooks today and cut our dispute response time under 20 minutes.',
      },
    ],
  },
  {
    id: 'ft-3',
    category: 'Governance',
    title: 'Handling emergency spend cap overrides during seasonal traffic spikes',
    author: 'Tariq Al-Mansoor',
    role: 'VP Engineering',
    createdAt: '1 day ago',
    upvotes: 31,
    body: 'Our support triage volume doubled overnight during a product drop. Looking for recommendations on configuring soft alerts at 85% budget before hard pause at 100%.',
    replies: [],
  },
  {
    id: 'ft-4',
    category: 'Venture Ops',
    title: 'Day-one starter kit for newly incubated ventures',
    author: 'Priya Nair',
    role: 'Managing Partner',
    createdAt: '2 days ago',
    upvotes: 42,
    body: 'Every new pod we spin up now starts with 3 Meridian templates: Month-end ledger close, Customer feedback triage, and Weekly runway monitor. Curious what everyone else includes.',
    replies: [],
  },
];

export const INITIAL_QUERIES: CommunityQuery[] = [
  {
    id: 'q-1',
    title: 'Can custom REST APIs without OpenAPI specs be wrapped as MCP tools?',
    askedBy: 'Siddharth Verma',
    topic: 'HTTP & MCP',
    createdAt: '3 hours ago',
    status: 'Answered',
    question:
      'We run an internal legacy ERP with JSON endpoints but no Swagger/OpenAPI spec. How do we expose two read endpoints safely to Meridian agents?',
    answer:
      'In the Connector Studio, choose Custom HTTP Adapter, define the base URL + bearer secret in your private vault, and declare input/output JSON schemas for each action. Meridian automatically exposes them as typed MCP tools with full audit logging.',
    answeredBy: 'Meridian Solutions Engineering',
  },
  {
    id: 'q-2',
    title: 'Does PII masking apply inside scheduled Workflow runs as well as chat?',
    askedBy: 'Hannah Lindqvist',
    topic: 'Governance',
    createdAt: '1 day ago',
    status: 'Answered',
    question:
      'If our Friday month-end workflow summarizes Zendesk refund tickets into #finance Slack, are phone numbers and card last-4 masked automatically?',
    answer:
      'Yes. When "Mask personal data" is enabled in your Governance Policy, redaction runs at the execution runtime layer—covering interactive chat, autonomous agents, and scheduled cron workflows alike.',
    answeredBy: 'Meera Krishnan · Trust & Compliance',
  },
  {
    id: 'q-3',
    title: 'How do SAML group claims map to Meridian venture-level permissions?',
    askedBy: 'David Okafor',
    topic: 'Identity & SSO',
    createdAt: '2 days ago',
    status: 'Answered',
    question:
      'We manage Okta groups per subsidiary (`venture-northstar`, `venture-kestrel`). Can Meridian auto-assign dashboard scope on login?',
    answer:
      'Yes. Map Okta or Google Workspace group attributes in Organization Settings -> Access Rules so members automatically inherit Viewer, Builder, or Admin rights only inside their designated ventures.',
    answeredBy: 'Meridian Solutions Engineering',
  },
  {
    id: 'q-4',
    title: 'Triggering a Meridian workflow directly from GitHub Actions deployment webhooks',
    askedBy: 'Nikhil Menon',
    topic: 'Engineering',
    createdAt: '4 days ago',
    status: 'Open',
    question:
      'Looking to generate release notes in Notion and notify #venture-eng whenever a tagged release succeeds on main with HMAC signature verification.',
  },
];
