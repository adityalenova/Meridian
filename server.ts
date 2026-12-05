import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  organization: string;
  ventureStage: string;
  message: string;
  submittedAt: string;
}

const submissions: ContactSubmission[] = [];

const CONNECTOR_DIRECTORY = [
  {
    id: 'slack',
    name: 'Slack',
    category: 'Messaging',
    description: 'Channels, thread triage, incident alerts, and approval prompts.',
    actions: ['Post summary', 'Create approval thread', 'Listen to mentions'],
  },
  {
    id: 'gmail',
    name: 'Gmail',
    category: 'Email',
    description: 'Invoice ingestion, vendor correspondence, and routing rules.',
    actions: ['Parse invoice PDF', 'Draft reply', 'Route by domain'],
  },
  {
    id: 'drive',
    name: 'Google Drive',
    category: 'Storage',
    description: 'Shared venture folders, board decks, and receipts indexing.',
    actions: ['Index receipts', 'Sync permissions', 'Export board pack'],
  },
  {
    id: 'sheets',
    name: 'Google Sheets',
    category: 'Data',
    description: 'Ledger reconciliation, unit economics, and live forecasts.',
    actions: ['Read ledger range', 'Append variance row', 'Flag overruns'],
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Engineering',
    description: 'Pull requests, release triage, and repository permissions.',
    actions: ['Triage issue', 'Summarize PR diff', 'Audit deploy checks'],
  },
  {
    id: 'asana',
    name: 'Asana',
    category: 'Operations',
    description: 'Cross-venture sprint tracking and automated task handoffs.',
    actions: ['Create gap task', 'Assign sprint owner', 'Sync milestone status'],
  },
  {
    id: 'notion',
    name: 'Notion',
    category: 'Knowledge',
    description: 'Venture playbooks, SOPs, and investment memos.',
    actions: ['Search wiki pages', 'Update venture brief', 'Log decision'],
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    category: 'CRM',
    description: 'Pipeline velocity, deal stage triggers, and account health.',
    actions: ['Update deal stage', 'Score inbound lead', 'Alert account owner'],
  },
  {
    id: 'dropbox',
    name: 'Dropbox',
    category: 'Storage',
    description: 'Contract vaults and diligence data rooms.',
    actions: ['Watch diligence folder', 'Archive signed PDF', 'Audit external links'],
  },
  {
    id: 'teams',
    name: 'Microsoft Teams',
    category: 'Messaging',
    description: 'Enterprise channels and executive escalation briefs.',
    actions: ['Send leadership brief', 'Escalate SLA breach', 'Post weekly digest'],
  },
  {
    id: 'stripe',
    name: 'Stripe',
    category: 'Finance',
    description: 'Subscription MRR, payouts, and billing exception alerts.',
    actions: ['Reconcile payouts', 'Flag failed invoice', 'Track venture MRR'],
  },
  {
    id: 'snowflake',
    name: 'Snowflake',
    category: 'Warehouse',
    description: 'Governed SQL queries and venture cohort telemetry.',
    actions: ['Run governed query', 'Export cohort slice', 'Monitor burn rate'],
  },
  {
    id: 'zendesk',
    name: 'Zendesk',
    category: 'Support',
    description: 'Ticket escalation, SLA monitors, and refund guardrails.',
    actions: ['Mask customer PII', 'Route refund ticket', 'Page on-call lead'],
  },
  {
    id: 'sharepoint',
    name: 'SharePoint',
    category: 'Enterprise',
    description: 'Controlled document vaults and compliance policies.',
    actions: ['Sync policy docs', 'Verify retention tag', 'Index finance vault'],
  },
  {
    id: 'confluence',
    name: 'Confluence',
    category: 'Knowledge',
    description: 'Architecture RFCs, postmortems, and engineering runbooks.',
    actions: ['Publish postmortem', 'Link incident thread', 'Update runbook'],
  },
  {
    id: 'linear',
    name: 'Linear',
    category: 'Engineering',
    description: 'Issue triage, cycle velocity, and customer feedback links.',
    actions: ['Link feedback item', 'Create bug ticket', 'Track cycle scope'],
  },
];

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '256kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'meridian' });
  });

  app.get('/api/connectors', (req, res) => {
    const query = String(req.query.q || '').trim().toLowerCase();
    const category = String(req.query.category || '').trim().toLowerCase();
    const filtered = CONNECTOR_DIRECTORY.filter((item) => {
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      const matchesCategory =
        !category || category === 'all' || item.category.toLowerCase() === category;
      return matchesQuery && matchesCategory;
    });
    res.json({ totalCount: 1140, connectors: filtered });
  });

  app.post('/api/contact', (req, res) => {
    const body = req.body ?? {};
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const organization = String(body.organization || '').trim();
    const ventureStage = String(body.ventureStage || 'Portfolio Ventures').trim();
    const message = String(body.message || '').trim();

    if (!name || name.length < 2) {
      res.status(400).json({ error: 'Please provide your full name.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      res.status(400).json({ error: 'Please enter a valid work email address.' });
      return;
    }

    if (!organization) {
      res.status(400).json({ error: 'Please enter your organization or venture studio name.' });
      return;
    }

    const record: ContactSubmission = {
      id: `MRD-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      name,
      email,
      organization,
      ventureStage,
      message,
      submittedAt: new Date().toISOString(),
    };

    submissions.unshift(record);
    if (submissions.length > 100) {
      submissions.pop();
    }

    res.status(201).json({
      success: true,
      referenceId: record.id,
      submittedAt: record.submittedAt,
    });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distPath, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Meridian server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Meridian server:', err);
  process.exit(1);
});
