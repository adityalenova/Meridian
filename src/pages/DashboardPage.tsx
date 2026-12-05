import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Activity,
  ArrowLeft,
  Building2,
  Inbox,
  LogOut,
  Pause,
  Play,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  Workflow as WorkflowIcon,
  X,
} from 'lucide-react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  increment,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { BrandLogo } from '../components/BrandMark';

type DashboardTab = 'overview' | 'ventures' | 'workflows' | 'governance' | 'inquiries';

interface VentureDoc {
  id: string;
  ownerId: string;
  name: string;
  sector: string;
  status: 'active' | 'paused' | 'archived';
  monthlyBudget: number;
  monthlySpend: number;
  primaryModel: string;
  createdAt?: Timestamp | null;
}

interface WorkflowDoc {
  id: string;
  ownerId: string;
  ventureId: string;
  ventureName: string;
  name: string;
  kind: 'app' | 'agent' | 'workflow';
  schedule: string;
  status: 'running' | 'paused';
  runCount: number;
  createdAt?: Timestamp | null;
}

interface PolicyDoc {
  ownerId: string;
  maskPersonalData: boolean;
  blockExternalEmail: boolean;
  requireApprovalAboveCap: boolean;
}

interface AuditLogDoc {
  id: string;
  ownerId: string;
  actorName: string;
  action: string;
  source: 'Admin' | 'In app' | 'Workflow';
  createdAt?: Timestamp | null;
}

interface InquiryDoc {
  id: string;
  ownerId: string;
  name: string;
  email: string;
  organization: string;
  ventureStage: string;
  message: string;
  status: 'new' | 'reviewed';
  createdAt?: Timestamp | null;
}

interface DashboardPageProps {
  onNavigateHome: () => void;
  onNavigateGetInTouch: () => void;
  onRequireSignIn: () => void;
}

function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatTimestamp(ts?: Timestamp | null): string {
  if (!ts || typeof ts.toDate !== 'function') return 'Just now';
  return ts.toDate().toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function DashboardPage({
  onNavigateHome,
  onNavigateGetInTouch,
  onRequireSignIn,
}: DashboardPageProps) {
  const { user, authReady, signOutUser } = useAuth();
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');

  const [ventures, setVentures] = useState<VentureDoc[]>([]);
  const [workflows, setWorkflows] = useState<WorkflowDoc[]>([]);
  const [policies, setPolicies] = useState<PolicyDoc>({
    ownerId: '',
    maskPersonalData: true,
    blockExternalEmail: false,
    requireApprovalAboveCap: true,
  });
  const [auditLogs, setAuditLogs] = useState<AuditLogDoc[]>([]);
  const [inquiries, setInquiries] = useState<InquiryDoc[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  const [searchQuery, setSearchQuery] = useState('');
  const [workflowFilter, setWorkflowFilter] = useState<'all' | 'app' | 'agent' | 'workflow'>('all');
  const [seeding, setSeeding] = useState(false);

  // Create Venture Modal
  const [newVentureOpen, setNewVentureOpen] = useState(false);
  const [vName, setVName] = useState('');
  const [vSector, setVSector] = useState('Fintech Ops');
  const [vBudget, setVBudget] = useState('350000');
  const [vModel, setVModel] = useState('Claude + Gemini');
  const [savingVenture, setSavingVenture] = useState(false);

  // Create Workflow Modal
  const [newWorkflowOpen, setNewWorkflowOpen] = useState(false);
  const [wName, setWName] = useState('');
  const [wVentureId, setWVentureId] = useState('');
  const [wKind, setWKind] = useState<'app' | 'agent' | 'workflow'>('workflow');
  const [wSchedule, setWSchedule] = useState('Every Friday, 5 pm');
  const [savingWorkflow, setSavingWorkflow] = useState(false);

  useEffect(() => {
    if (authReady && !user) {
      onRequireSignIn();
    }
  }, [authReady, user, onRequireSignIn]);

  const uid = user?.uid;

  useEffect(() => {
    if (!authReady || !uid) return;
    setLoadingData(true);

    const venturesQ = query(
      collection(db, 'ventures'),
      where('ownerId', '==', uid),
      limit(50),
    );
    const unsubVentures = onSnapshot(
      venturesQ,
      (snap) => {
        const items: VentureDoc[] = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<VentureDoc, 'id'>),
        }));
        setVentures(items);
        setLoadingData(false);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'ventures');
      },
    );

    const workflowsQ = query(
      collection(db, 'workflows'),
      where('ownerId', '==', uid),
      limit(50),
    );
    const unsubWorkflows = onSnapshot(
      workflowsQ,
      (snap) => {
        const items: WorkflowDoc[] = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<WorkflowDoc, 'id'>),
        }));
        setWorkflows(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'workflows');
      },
    );

    const policyRef = doc(db, 'policies', uid);
    const unsubPolicy = onSnapshot(
      policyRef,
      (snap) => {
        if (snap.exists()) {
          setPolicies(snap.data() as PolicyDoc);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, `policies/${uid}`);
      },
    );

    const logsQ = query(
      collection(db, 'auditLogs'),
      where('ownerId', '==', uid),
      limit(50),
    );
    const unsubLogs = onSnapshot(
      logsQ,
      (snap) => {
        const items: AuditLogDoc[] = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<AuditLogDoc, 'id'>),
        }));
        items.sort((a, b) => {
          const ta = a.createdAt?.toMillis?.() ?? 0;
          const tb = b.createdAt?.toMillis?.() ?? 0;
          return tb - ta;
        });
        setAuditLogs(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'auditLogs');
      },
    );

    const inquiriesQ = query(
      collection(db, 'inquiries'),
      where('ownerId', '==', uid),
      limit(50),
    );
    const unsubInquiries = onSnapshot(
      inquiriesQ,
      (snap) => {
        const items: InquiryDoc[] = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<InquiryDoc, 'id'>),
        }));
        setInquiries(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'inquiries');
      },
    );

    return () => {
      unsubVentures();
      unsubWorkflows();
      unsubPolicy();
      unsubLogs();
      unsubInquiries();
    };
  }, [authReady, uid]);

  useEffect(() => {
    if (!wVentureId && ventures.length > 0) {
      setWVentureId(ventures[0].id);
    }
  }, [ventures, wVentureId]);

  const actorName = useMemo(() => {
    if (!user) return 'Member';
    return (user.displayName || user.email?.split('@')[0] || 'Member').slice(0, 100);
  }, [user]);

  const recordAudit = async (action: string, source: 'Admin' | 'In app' | 'Workflow') => {
    if (!uid) return;
    try {
      await addDoc(collection(db, 'auditLogs'), {
        ownerId: uid,
        actorName,
        action: action.slice(0, 200),
        source,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'auditLogs');
    }
  };

  const handleLoadSampleVentures = async () => {
    if (!uid || seeding) return;
    setSeeding(true);
    try {
      const ventureBatch = writeBatch(db);
      const v1 = doc(collection(db, 'ventures'));
      const v2 = doc(collection(db, 'ventures'));
      const v3 = doc(collection(db, 'ventures'));

      ventureBatch.set(v1, {
        ownerId: uid,
        name: 'Northstar',
        sector: 'Fintech Ops',
        status: 'active',
        monthlyBudget: 400000,
        monthlySpend: 248000,
        primaryModel: 'Claude + Gemini',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      ventureBatch.set(v2, {
        ownerId: uid,
        name: 'Kestrel',
        sector: 'Supply Chain',
        status: 'active',
        monthlyBudget: 320000,
        monthlySpend: 214000,
        primaryModel: 'OpenAI + Mistral',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      ventureBatch.set(v3, {
        ownerId: uid,
        name: 'Aurelia',
        sector: 'Enterprise SaaS',
        status: 'active',
        monthlyBudget: 450000,
        monthlySpend: 312000,
        primaryModel: 'Gemini + Cursor',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      await ventureBatch.commit();

      const workflowBatch = writeBatch(db);
      const w1 = doc(collection(db, 'workflows'));
      const w2 = doc(collection(db, 'workflows'));
      const w3 = doc(collection(db, 'workflows'));

      workflowBatch.set(w1, {
        ownerId: uid,
        ventureId: v1.id,
        ventureName: 'Northstar',
        name: 'Month-end ledger close',
        kind: 'workflow',
        schedule: 'Every Friday, 5 pm',
        status: 'running',
        runCount: 28,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      workflowBatch.set(w2, {
        ownerId: uid,
        ventureId: v2.id,
        ventureName: 'Kestrel',
        name: 'Stock reorder agent',
        kind: 'agent',
        schedule: 'Real-time trigger',
        status: 'running',
        runCount: 64,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      workflowBatch.set(w3, {
        ownerId: uid,
        ventureId: v3.id,
        ventureName: 'Aurelia',
        name: 'Budget vs spend monitor',
        kind: 'app',
        schedule: 'Continuous',
        status: 'running',
        runCount: 112,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      const logRef = doc(collection(db, 'auditLogs'));
      workflowBatch.set(logRef, {
        ownerId: uid,
        actorName,
        action: 'Initialized 3 sample ventures and 3 governed workflows',
        source: 'Admin',
        createdAt: serverTimestamp(),
      });

      await workflowBatch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'ventures');
    } finally {
      setSeeding(false);
    }
  };

  const handleCreateVenture = async (e: FormEvent) => {
    e.preventDefault();
    if (!uid || !vName.trim()) return;
    setSavingVenture(true);
    const cleanName = vName.trim().slice(0, 100);
    const budgetNum = Math.max(0, Math.min(1000000000, Number(vBudget) || 0));

    try {
      await addDoc(collection(db, 'ventures'), {
        ownerId: uid,
        name: cleanName,
        sector: vSector.trim().slice(0, 60) || 'Operations',
        status: 'active',
        monthlyBudget: budgetNum,
        monthlySpend: Math.round(budgetNum * 0.25),
        primaryModel: vModel.trim().slice(0, 60) || 'Claude + Gemini',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await recordAudit(`Created venture ${cleanName}`, 'Admin');
      setVName('');
      setNewVentureOpen(false);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'ventures');
    } finally {
      setSavingVenture(false);
    }
  };

  const handleToggleVentureStatus = async (venture: VentureDoc) => {
    if (!uid) return;
    const nextStatus = venture.status === 'active' ? 'paused' : 'active';
    try {
      await updateDoc(doc(db, 'ventures', venture.id), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      await recordAudit(
        `${nextStatus === 'active' ? 'Activated' : 'Paused'} venture ${venture.name}`,
        'Admin',
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `ventures/${venture.id}`);
    }
  };

  const handleDeleteVenture = async (venture: VentureDoc) => {
    if (!uid) return;
    try {
      await deleteDoc(doc(db, 'ventures', venture.id));
      await recordAudit(`Removed venture ${venture.name}`, 'Admin');
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `ventures/${venture.id}`);
    }
  };

  const handleCreateWorkflow = async (e: FormEvent) => {
    e.preventDefault();
    if (!uid || !wName.trim() || !wVentureId) return;
    const parentVenture = ventures.find((v) => v.id === wVentureId);
    if (!parentVenture) return;

    setSavingWorkflow(true);
    const cleanName = wName.trim().slice(0, 100);
    try {
      await addDoc(collection(db, 'workflows'), {
        ownerId: uid,
        ventureId: parentVenture.id,
        ventureName: parentVenture.name.slice(0, 100),
        name: cleanName,
        kind: wKind,
        schedule: wSchedule.trim().slice(0, 60) || 'On demand',
        status: 'running',
        runCount: 1,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await recordAudit(`Published ${wKind} "${cleanName}" on ${parentVenture.name}`, 'In app');
      setWName('');
      setNewWorkflowOpen(false);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'workflows');
    } finally {
      setSavingWorkflow(false);
    }
  };

  const handleRunWorkflow = async (wf: WorkflowDoc) => {
    if (!uid) return;
    try {
      await updateDoc(doc(db, 'workflows', wf.id), {
        runCount: increment(1),
        updatedAt: serverTimestamp(),
      });
      await recordAudit(`Executed ${wf.name} (${wf.ventureName})`, 'Workflow');
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `workflows/${wf.id}`);
    }
  };

  const handleToggleWorkflowStatus = async (wf: WorkflowDoc) => {
    if (!uid) return;
    const nextStatus = wf.status === 'running' ? 'paused' : 'running';
    try {
      await updateDoc(doc(db, 'workflows', wf.id), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      await recordAudit(
        `${nextStatus === 'running' ? 'Resumed' : 'Paused'} ${wf.name}`,
        'Admin',
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `workflows/${wf.id}`);
    }
  };

  const handleDeleteWorkflow = async (wf: WorkflowDoc) => {
    if (!uid) return;
    try {
      await deleteDoc(doc(db, 'workflows', wf.id));
      await recordAudit(`Deleted ${wf.name}`, 'Admin');
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `workflows/${wf.id}`);
    }
  };

  const handleTogglePolicy = async (
    key: 'maskPersonalData' | 'blockExternalEmail' | 'requireApprovalAboveCap',
  ) => {
    if (!uid) return;
    const nextValue = !policies[key];
    try {
      await setDoc(doc(db, 'policies', uid), {
        ownerId: uid,
        maskPersonalData: policies.maskPersonalData,
        blockExternalEmail: policies.blockExternalEmail,
        requireApprovalAboveCap: policies.requireApprovalAboveCap,
        [key]: nextValue,
        updatedAt: serverTimestamp(),
      });
      await recordAudit(`Set ${key} to ${nextValue ? 'enabled' : 'disabled'}`, 'Admin');
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `policies/${uid}`);
    }
  };

  if (!authReady || !user) {
    return (
      <div className="min-h-screen bg-[#fafafa] flex items-center justify-center text-[14px] text-[#525252]">
        Loading Meridian workspace...
      </div>
    );
  }

  const totalBudget = ventures.reduce((acc, v) => acc + (v.monthlyBudget || 0), 0);
  const totalSpend = ventures.reduce((acc, v) => acc + (v.monthlySpend || 0), 0);
  const activeVenturesCount = ventures.filter((v) => v.status === 'active').length;
  const runningWorkflowsCount = workflows.filter((w) => w.status === 'running').length;

  const filteredVentures = ventures.filter((v) => {
    const q = searchQuery.trim().toLowerCase();
    return (
      !q ||
      v.name.toLowerCase().includes(q) ||
      v.sector.toLowerCase().includes(q) ||
      v.primaryModel.toLowerCase().includes(q)
    );
  });

  const filteredWorkflows = workflows.filter((w) => {
    const matchesKind = workflowFilter === 'all' || w.kind === workflowFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQ =
      !q ||
      w.name.toLowerCase().includes(q) ||
      w.ventureName.toLowerCase().includes(q);
    return matchesKind && matchesQ;
  });

  const navItems: { id: DashboardTab; label: string; icon: typeof Activity }[] = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'ventures', label: 'Ventures', icon: Building2 },
    { id: 'workflows', label: 'Workflows', icon: WorkflowIcon },
    { id: 'governance', label: 'Governance', icon: ShieldCheck },
    { id: 'inquiries', label: 'Inquiries', icon: Inbox },
  ];

  const tabTitles: Record<DashboardTab, string> = {
    overview: 'Overview',
    ventures: 'Ventures',
    workflows: 'Workflows & Agents',
    governance: 'Governance & Audit',
    inquiries: 'Submitted Inquiries',
  };

  return (
    <div className="min-h-screen bg-[#f8f8f8] text-[#141414] flex">
      {/* Left Sidebar (250px) */}
      <aside className="hidden lg:flex w-[250px] shrink-0 border-r border-black/[0.08] bg-white flex-col justify-between">
        <div>
          <div className="h-16 px-5 border-b border-black/[0.06] flex items-center justify-between">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="whitespace-nowrap"
            >
              <BrandLogo
                markClassName="w-5 h-5 text-[#141414]"
                textClassName="text-[18px] font-semibold tracking-tight text-[#141414]"
              />
            </a>
          </div>

          <nav className="p-3 space-y-1" aria-label="Dashboard sections">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#141414] text-white'
                      : 'text-[#525252] hover:bg-[#f4f4f5] hover:text-[#141414]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="px-4 pt-4 mt-4 border-t border-black/[0.06]">
            <button
              type="button"
              onClick={onNavigateHome}
              className="w-full flex items-center gap-2 text-[13px] text-[#525252] hover:text-[#141414] py-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Public website</span>
            </button>
            <button
              type="button"
              onClick={onNavigateGetInTouch}
              className="w-full flex items-center gap-2 text-[13px] text-[#525252] hover:text-[#141414] py-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Request enterprise setup</span>
            </button>
          </div>
        </div>

        {/* User Profile Footer */}
        <div className="p-4 border-t border-black/[0.06]">
          <div className="flex items-center gap-2.5">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={actorName}
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-full border border-black/[0.08] object-cover shrink-0"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-[#141414] text-white text-[12px] font-semibold flex items-center justify-center shrink-0">
                {actorName.slice(0, 2).toUpperCase()}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-medium text-[#141414] truncate">{actorName}</div>
              <div className="text-[11px] text-[#737373] truncate">{user.email}</div>
            </div>
            <button
              type="button"
              onClick={() => void signOutUser()}
              title="Sign out"
              aria-label="Sign out"
              className="p-1.5 rounded-lg text-[#737373] hover:text-[#141414] hover:bg-[#f4f4f5] cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar Contract */}
        <header className="h-16 bg-white border-b border-black/[0.08] px-5 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-[13.5px] min-w-0">
            <button
              type="button"
              onClick={onNavigateHome}
              className="lg:hidden font-semibold text-[#141414] whitespace-nowrap"
            >
              meridian
            </button>
            <span className="hidden sm:inline text-[#737373]">Meridian</span>
            <span className="hidden sm:inline text-[#a3a3a3]">/</span>
            <span className="hidden sm:inline text-[#737373]">Dashboard</span>
            <span className="hidden sm:inline text-[#a3a3a3]">/</span>
            <span className="font-semibold text-[#141414] truncate">{tabTitles[activeTab]}</span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setNewVentureOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#141414] text-white text-[13px] font-medium hover:bg-[#262626] whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New venture</span>
            </button>
            {ventures.length > 0 && (
              <button
                type="button"
                onClick={() => setNewWorkflowOpen(true)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-black/[0.1] bg-white text-[#141414] text-[13px] font-medium hover:bg-[#fafafa] whitespace-nowrap cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New workflow</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="lg:hidden px-3 py-2 rounded-xl border border-black/[0.1] text-[12.5px] font-medium text-[#525252] cursor-pointer"
            >
              Sign out
            </button>
          </div>
        </header>

        {/* Mobile Nav Bar */}
        <div className="lg:hidden bg-white border-b border-black/[0.06] px-4 py-2 flex items-center gap-1.5 overflow-x-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`px-3 py-1.5 rounded-lg text-[12.5px] font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === item.id
                  ? 'bg-[#141414] text-white'
                  : 'text-[#525252] hover:bg-[#f4f4f5]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Viewport Body */}
        <main className="flex-1 p-5 sm:p-8 max-w-6xl w-full mx-auto space-y-6">
          {/* Empty Workspace Callout if no ventures yet */}
          {!loadingData && ventures.length === 0 && (
            <div className="rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-[18px] font-semibold text-[#141414]">
                  No ventures configured yet
                </h2>
                <p className="mt-1 text-[14px] text-[#525252]">
                  Create your first organization venture or load a 3-venture starter workspace to explore live workflows and governance rules.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  disabled={seeding}
                  onClick={handleLoadSampleVentures}
                  className="px-4 py-2.5 rounded-xl border border-black/[0.12] bg-white text-[13.5px] font-medium text-[#141414] hover:bg-[#fafafa] disabled:opacity-60 cursor-pointer whitespace-nowrap"
                >
                  {seeding ? 'Loading...' : 'Load sample ventures'}
                </button>
                <button
                  type="button"
                  onClick={() => setNewVentureOpen(true)}
                  className="px-4 py-2.5 rounded-xl bg-[#141414] text-white text-[13.5px] font-medium hover:bg-[#262626] cursor-pointer whitespace-nowrap"
                >
                  Create venture
                </button>
              </div>
            </div>
          )}

          {/* KPI Strip (always visible on Overview, Ventures, Workflows) */}
          {(activeTab === 'overview' || activeTab === 'ventures' || activeTab === 'workflows') && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl border border-black/[0.08] bg-white p-4">
                <div className="text-[12px] text-[#737373]">Active ventures</div>
                <div className="mt-1.5 text-[24px] font-semibold text-[#141414] tabular-nums">
                  {activeVenturesCount}
                </div>
                <div className="mt-0.5 text-[11.5px] text-[#737373] tabular-nums">
                  {ventures.length} total entities
                </div>
              </div>
              <div className="rounded-xl border border-black/[0.08] bg-white p-4">
                <div className="text-[12px] text-[#737373]">Monthly budget</div>
                <div className="mt-1.5 text-[24px] font-semibold text-[#141414] tabular-nums">
                  {formatInr(totalBudget)}
                </div>
                <div className="mt-0.5 text-[11.5px] text-[#737373]">Across active pods</div>
              </div>
              <div className="rounded-xl border border-black/[0.08] bg-white p-4">
                <div className="text-[12px] text-[#737373]">Current spend</div>
                <div className="mt-1.5 text-[24px] font-semibold text-[#141414] tabular-nums">
                  {formatInr(totalSpend)}
                </div>
                <div className="mt-0.5 text-[11.5px] text-[#16a34a] tabular-nums">
                  {totalBudget > 0 ? `${Math.round((totalSpend / totalBudget) * 100)}% utilized` : '0% utilized'}
                </div>
              </div>
              <div className="rounded-xl border border-black/[0.08] bg-white p-4">
                <div className="text-[12px] text-[#737373]">Running automations</div>
                <div className="mt-1.5 text-[24px] font-semibold text-[#141414] tabular-nums">
                  {runningWorkflowsCount}
                </div>
                <div className="mt-0.5 text-[11.5px] text-[#737373] tabular-nums">
                  {workflows.reduce((acc, w) => acc + (w.runCount || 0), 0)} total runs
                </div>
              </div>
            </div>
          )}

          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6">
              {/* Budget Utilization Table */}
              <div className="rounded-xl border border-black/[0.08] bg-white overflow-hidden">
                <div className="px-5 py-4 border-b border-black/[0.06] flex items-center justify-between">
                  <h2 className="text-[15px] font-semibold text-[#141414]">
                    Venture budget vs spend
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('ventures')}
                    className="text-[12.5px] font-medium text-[#525252] hover:text-[#141414] cursor-pointer"
                  >
                    Manage all
                  </button>
                </div>

                {ventures.length === 0 ? (
                  <div className="p-8 text-center text-[13.5px] text-[#737373]">
                    Your ventures and budget allocation bars will appear here.
                  </div>
                ) : (
                  <div className="divide-y divide-black/[0.06]">
                    {ventures.map((v) => {
                      const pct =
                        v.monthlyBudget > 0
                          ? Math.min(100, Math.round((v.monthlySpend / v.monthlyBudget) * 100))
                          : 0;
                      const over = v.monthlySpend > v.monthlyBudget;
                      return (
                        <div key={v.id} className="px-5 py-3.5 space-y-2">
                          <div className="flex items-center justify-between gap-4 text-[13px]">
                            <div>
                              <span className="font-semibold text-[#141414]">{v.name}</span>
                              <span aria-hidden="true" className="mx-1.5 text-[#a3a3a3]">
                                ·
                              </span>
                              <span className="text-[#737373]">{v.sector}</span>
                            </div>
                            <span
                              className={`font-mono text-[12.5px] tabular-nums ${
                                over ? 'text-[#dc2626] font-medium' : 'text-[#404040]'
                              }`}
                            >
                              {formatInr(v.monthlySpend)} / {formatInr(v.monthlyBudget)}
                            </span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-[#f0f0f2] overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${
                                over ? 'bg-[#dc2626]' : 'bg-[#141414]'
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Recent Audit Events */}
              <div className="rounded-xl border border-black/[0.08] bg-white overflow-hidden">
                <div className="px-5 py-4 border-b border-black/[0.06] flex items-center justify-between">
                  <h2 className="text-[15px] font-semibold text-[#141414]">Recent audit trail</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('governance')}
                    className="text-[12.5px] font-medium text-[#525252] hover:text-[#141414] cursor-pointer"
                  >
                    Full log
                  </button>
                </div>

                {auditLogs.length === 0 ? (
                  <div className="p-8 text-center text-[13.5px] text-[#737373]">
                    Actions performed in your workspace are logged here automatically.
                  </div>
                ) : (
                  <div className="divide-y divide-black/[0.06]">
                    {auditLogs.slice(0, 6).map((log) => (
                      <div
                        key={log.id}
                        className="px-5 py-3 flex items-center justify-between gap-3 text-[12.5px]"
                      >
                        <div className="min-w-0">
                          <div className="font-medium text-[#141414] truncate">{log.action}</div>
                          <div className="text-[11px] text-[#737373]">
                            {log.actorName} · {log.source}
                          </div>
                        </div>
                        <span className="text-[11px] text-[#737373] tabular-nums whitespace-nowrap">
                          {formatTimestamp(log.createdAt)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* VENTURES TAB */}
          {activeTab === 'ventures' && (
            <div className="rounded-xl border border-black/[0.08] bg-white overflow-hidden">
              <div className="px-5 py-4 border-b border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative max-w-xs w-full">
                  <Search className="w-4 h-4 text-[#737373] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter ventures..."
                    className="w-full rounded-lg border border-black/[0.1] bg-[#fafafa] pl-9 pr-3 py-1.5 text-[13px] focus:outline-none focus:ring-2 focus:ring-[#141414]/15"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setNewVentureOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#141414] text-white text-[12.5px] font-medium hover:bg-[#262626] cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add venture</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[13px]">
                  <thead>
                    <tr className="border-b border-black/[0.06] text-[11.5px] font-medium text-[#737373] bg-[#fafafa]">
                      <th className="py-2.5 px-5">Venture</th>
                      <th className="py-2.5 px-4">Sector</th>
                      <th className="py-2.5 px-4">Models</th>
                      <th className="py-2.5 px-4 text-right">Budget</th>
                      <th className="py-2.5 px-4 text-right">Spend</th>
                      <th className="py-2.5 px-4">Status</th>
                      <th className="py-2.5 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/[0.06]">
                    {filteredVentures.map((v) => (
                      <tr key={v.id} className="hover:bg-[#fafafa] transition-colors h-11">
                        <td className="px-5 font-semibold text-[#141414] whitespace-nowrap">
                          {v.name}
                        </td>
                        <td className="px-4 text-[#525252] whitespace-nowrap">{v.sector}</td>
                        <td className="px-4 text-[#525252] whitespace-nowrap">{v.primaryModel}</td>
                        <td className="px-4 text-right font-mono tabular-nums whitespace-nowrap">
                          {formatInr(v.monthlyBudget)}
                        </td>
                        <td className="px-4 text-right font-mono tabular-nums whitespace-nowrap">
                          {formatInr(v.monthlySpend)}
                        </td>
                        <td className="px-4 whitespace-nowrap">
                          <span
                            className={`text-[12px] font-medium ${
                              v.status === 'active' ? 'text-[#16a34a]' : 'text-[#d97706]'
                            }`}
                          >
                            {v.status === 'active' ? 'Active' : 'Paused'}
                          </span>
                        </td>
                        <td className="px-5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => void handleToggleVentureStatus(v)}
                              className="text-[12px] font-medium text-[#404040] hover:text-[#141414] cursor-pointer"
                            >
                              {v.status === 'active' ? 'Pause' : 'Resume'}
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleDeleteVenture(v)}
                              aria-label={`Delete ${v.name}`}
                              className="p-1 text-[#737373] hover:text-[#dc2626] cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* WORKFLOWS TAB */}
          {activeTab === 'workflows' && (
            <div className="rounded-xl border border-black/[0.08] bg-white overflow-hidden">
              <div className="px-5 py-4 border-b border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-1 p-1 rounded-lg bg-[#f4f4f5] w-fit">
                  {(['all', 'app', 'agent', 'workflow'] as const).map((kind) => (
                    <button
                      key={kind}
                      type="button"
                      onClick={() => setWorkflowFilter(kind)}
                      className={`px-3 py-1 rounded-md text-[12px] font-medium capitalize transition-colors cursor-pointer ${
                        workflowFilter === kind
                          ? 'bg-white text-[#141414] shadow-xs'
                          : 'text-[#525252] hover:text-[#141414]'
                      }`}
                    >
                      {kind}
                    </button>
                  ))}
                </div>

                {ventures.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setNewWorkflowOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#141414] text-white text-[12.5px] font-medium hover:bg-[#262626] cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add workflow</span>
                  </button>
                )}
              </div>

              {filteredWorkflows.length === 0 ? (
                <div className="p-10 text-center text-[13.5px] text-[#737373]">
                  No workflows found. Create a venture first, then attach an app, agent, or workflow.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-[13px]">
                    <thead>
                      <tr className="border-b border-black/[0.06] text-[11.5px] font-medium text-[#737373] bg-[#fafafa]">
                        <th className="py-2.5 px-5">Name</th>
                        <th className="py-2.5 px-4">Venture</th>
                        <th className="py-2.5 px-4">Type</th>
                        <th className="py-2.5 px-4">Schedule</th>
                        <th className="py-2.5 px-4 text-right">Runs</th>
                        <th className="py-2.5 px-4">State</th>
                        <th className="py-2.5 px-5 text-right">Controls</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/[0.06]">
                      {filteredWorkflows.map((wf) => (
                        <tr key={wf.id} className="hover:bg-[#fafafa] transition-colors h-11">
                          <td className="px-5 font-semibold text-[#141414] whitespace-nowrap">
                            {wf.name}
                          </td>
                          <td className="px-4 text-[#525252] whitespace-nowrap">
                            {wf.ventureName}
                          </td>
                          <td className="px-4 capitalize text-[#525252] whitespace-nowrap">
                            {wf.kind}
                          </td>
                          <td className="px-4 text-[#737373] whitespace-nowrap">{wf.schedule}</td>
                          <td className="px-4 text-right font-mono tabular-nums whitespace-nowrap">
                            {wf.runCount}
                          </td>
                          <td className="px-4 whitespace-nowrap">
                            <span
                              className={`text-[12px] font-medium ${
                                wf.status === 'running' ? 'text-[#16a34a]' : 'text-[#d97706]'
                              }`}
                            >
                              {wf.status === 'running' ? 'Running' : 'Paused'}
                            </span>
                          </td>
                          <td className="px-5 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-2.5">
                              <button
                                type="button"
                                onClick={() => void handleRunWorkflow(wf)}
                                className="inline-flex items-center gap-1 text-[12px] font-medium text-[#141414] hover:underline cursor-pointer"
                              >
                                <Play className="w-3 h-3" />
                                <span>Run</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => void handleToggleWorkflowStatus(wf)}
                                className="text-[12px] text-[#525252] hover:text-[#141414] cursor-pointer"
                              >
                                {wf.status === 'running' ? (
                                  <Pause className="w-3.5 h-3.5" />
                                ) : (
                                  <Play className="w-3.5 h-3.5" />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => void handleDeleteWorkflow(wf)}
                                aria-label={`Delete ${wf.name}`}
                                className="text-[#737373] hover:text-[#dc2626] cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* GOVERNANCE TAB */}
          {activeTab === 'governance' && (
            <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-6">
              <div className="rounded-xl border border-black/[0.08] bg-white p-5 space-y-4">
                <div>
                  <h2 className="text-[16px] font-semibold text-[#141414]">
                    Organization guardrails
                  </h2>
                  <p className="mt-1 text-[13px] text-[#666666]">
                    Changes take effect immediately across all connected apps and workflows.
                  </p>
                </div>

                {[
                  {
                    key: 'maskPersonalData' as const,
                    title: 'Mask personal data',
                    desc: 'Automatically redact customer phone numbers and card digits in chat and logs.',
                  },
                  {
                    key: 'blockExternalEmail' as const,
                    title: 'Block external email',
                    desc: 'Prevent automated agents from emailing domains outside your organization.',
                  },
                  {
                    key: 'requireApprovalAboveCap' as const,
                    title: 'Require approval above spend cap',
                    desc: 'Hold outbound POs and workflow executions when monthly budget reaches 100%.',
                  },
                ].map((item) => {
                  const enabled = policies[item.key];
                  return (
                    <div
                      key={item.key}
                      className="rounded-xl border border-black/[0.07] bg-[#fafafa] p-3.5 flex items-center justify-between gap-4"
                    >
                      <div>
                        <div className="text-[13.5px] font-medium text-[#141414]">{item.title}</div>
                        <div className="text-[12px] text-[#666666] mt-0.5">{item.desc}</div>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={enabled}
                        onClick={() => void handleTogglePolicy(item.key)}
                        className={`w-10 h-6 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                          enabled ? 'bg-[#141414]' : 'bg-[#d4d4d8]'
                        }`}
                      >
                        <span
                          className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                            enabled ? 'translate-x-4' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-xl border border-black/[0.08] bg-white overflow-hidden">
                <div className="px-5 py-4 border-b border-black/[0.06]">
                  <h2 className="text-[16px] font-semibold text-[#141414]">Audit log</h2>
                </div>
                {auditLogs.length === 0 ? (
                  <div className="p-8 text-center text-[13.5px] text-[#737373]">
                    No audit entries recorded yet.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-[12.5px]">
                      <thead>
                        <tr className="border-b border-black/[0.06] text-[11px] font-medium text-[#737373] bg-[#fafafa]">
                          <th className="py-2.5 px-5">Actor</th>
                          <th className="py-2.5 px-4">Action</th>
                          <th className="py-2.5 px-4">Source</th>
                          <th className="py-2.5 px-5 text-right">Time</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-black/[0.06]">
                        {auditLogs.map((log) => (
                          <tr key={log.id} className="h-10">
                            <td className="px-5 font-medium text-[#141414] whitespace-nowrap">
                              {log.actorName}
                            </td>
                            <td className="px-4 text-[#404040]">{log.action}</td>
                            <td className="px-4 text-[#737373] whitespace-nowrap">{log.source}</td>
                            <td className="px-5 text-right text-[#737373] tabular-nums whitespace-nowrap">
                              {formatTimestamp(log.createdAt)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* INQUIRIES TAB */}
          {activeTab === 'inquiries' && (
            <div className="rounded-xl border border-black/[0.08] bg-white overflow-hidden">
              <div className="px-5 py-4 border-b border-black/[0.06] flex items-center justify-between">
                <h2 className="text-[15px] font-semibold text-[#141414]">
                  Submitted contact inquiries
                </h2>
                <button
                  type="button"
                  onClick={onNavigateGetInTouch}
                  className="text-[13px] font-medium text-[#141414] hover:underline cursor-pointer"
                >
                  New inquiry
                </button>
              </div>
              {inquiries.length === 0 ? (
                <div className="p-10 text-center text-[13.5px] text-[#737373]">
                  Inquiries submitted from the Get in Touch page while signed in will appear here.
                </div>
              ) : (
                <div className="divide-y divide-black/[0.06]">
                  {inquiries.map((inq) => (
                    <div key={inq.id} className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div>
                        <div className="text-[14px] font-semibold text-[#141414]">
                          {inq.organization} · {inq.ventureStage}
                        </div>
                        <div className="text-[12.5px] text-[#666666] mt-0.5">
                          {inq.name} · {inq.email}
                        </div>
                        {inq.message && (
                          <p className="mt-2 text-[13px] text-[#404040] leading-relaxed">
                            {inq.message}
                          </p>
                        )}
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-[12px] font-medium text-[#16a34a] capitalize">
                          {inq.status}
                        </span>
                        <div className="text-[11.5px] text-[#737373] tabular-nums mt-0.5">
                          {formatTimestamp(inq.createdAt)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* Create Venture Modal */}
      {newVentureOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl bg-white border border-black/[0.08] shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-black/[0.06] flex items-center justify-between">
              <h3 className="text-[17px] font-semibold text-[#141414]">Create new venture</h3>
              <button
                type="button"
                onClick={() => setNewVentureOpen(false)}
                className="p-1.5 rounded-lg text-[#737373] hover:bg-[#f4f4f5] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateVenture} className="p-6 space-y-4">
              <div>
                <label className="block text-[12.5px] font-medium text-[#404040] mb-1">
                  Venture name
                </label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  value={vName}
                  onChange={(e) => setVName(e.target.value)}
                  placeholder="Vanguard Logistics"
                  className="w-full rounded-xl border border-black/[0.12] px-3.5 py-2.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#141414]/15"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12.5px] font-medium text-[#404040] mb-1">
                    Sector
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={60}
                    value={vSector}
                    onChange={(e) => setVSector(e.target.value)}
                    className="w-full rounded-xl border border-black/[0.12] px-3.5 py-2.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#141414]/15"
                  />
                </div>
                <div>
                  <label className="block text-[12.5px] font-medium text-[#404040] mb-1">
                    Monthly budget (₹)
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={vBudget}
                    onChange={(e) => setVBudget(e.target.value)}
                    className="w-full rounded-xl border border-black/[0.12] px-3.5 py-2.5 text-[14px] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#141414]/15"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[12.5px] font-medium text-[#404040] mb-1">
                  Primary AI model routing
                </label>
                <input
                  type="text"
                  required
                  maxLength={60}
                  value={vModel}
                  onChange={(e) => setVModel(e.target.value)}
                  className="w-full rounded-xl border border-black/[0.12] px-3.5 py-2.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#141414]/15"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setNewVentureOpen(false)}
                  className="px-4 py-2 rounded-xl text-[13.5px] font-medium text-[#525252] hover:bg-[#f4f4f5] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingVenture}
                  className="px-4 py-2 rounded-xl bg-[#141414] text-white text-[13.5px] font-medium hover:bg-[#262626] disabled:opacity-60 cursor-pointer"
                >
                  {savingVenture ? 'Creating...' : 'Create venture'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create Workflow Modal */}
      {newWorkflowOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl bg-white border border-black/[0.08] shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-black/[0.06] flex items-center justify-between">
              <h3 className="text-[17px] font-semibold text-[#141414]">Deploy app, agent or workflow</h3>
              <button
                type="button"
                onClick={() => setNewWorkflowOpen(false)}
                className="p-1.5 rounded-lg text-[#737373] hover:bg-[#f4f4f5] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateWorkflow} className="p-6 space-y-4">
              <div>
                <label className="block text-[12.5px] font-medium text-[#404040] mb-1">
                  Target venture
                </label>
                <select
                  value={wVentureId}
                  onChange={(e) => setWVentureId(e.target.value)}
                  className="w-full rounded-xl border border-black/[0.12] bg-white px-3.5 py-2.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#141414]/15"
                >
                  {ventures.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[12.5px] font-medium text-[#404040] mb-1">
                  Workflow or agent name
                </label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  value={wName}
                  onChange={(e) => setWName(e.target.value)}
                  placeholder="Invoice approval router"
                  className="w-full rounded-xl border border-black/[0.12] px-3.5 py-2.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#141414]/15"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12.5px] font-medium text-[#404040] mb-1">
                    Type
                  </label>
                  <select
                    value={wKind}
                    onChange={(e) => setWKind(e.target.value as 'app' | 'agent' | 'workflow')}
                    className="w-full rounded-xl border border-black/[0.12] bg-white px-3.5 py-2.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#141414]/15"
                  >
                    <option value="workflow">Workflow</option>
                    <option value="agent">Agent</option>
                    <option value="app">App</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[12.5px] font-medium text-[#404040] mb-1">
                    Schedule
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={60}
                    value={wSchedule}
                    onChange={(e) => setWSchedule(e.target.value)}
                    className="w-full rounded-xl border border-black/[0.12] px-3.5 py-2.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#141414]/15"
                  />
                </div>
              </div>
              <div className="pt-2 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setNewWorkflowOpen(false)}
                  className="px-4 py-2 rounded-xl text-[13.5px] font-medium text-[#525252] hover:bg-[#f4f4f5] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingWorkflow}
                  className="px-4 py-2 rounded-xl bg-[#141414] text-white text-[13.5px] font-medium hover:bg-[#262626] disabled:opacity-60 cursor-pointer"
                >
                  {savingWorkflow ? 'Deploying...' : 'Deploy'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
