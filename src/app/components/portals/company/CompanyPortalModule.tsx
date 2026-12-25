import { useMemo, useState, type ReactNode } from 'react';
import { BarChart3, Bot, Download, Plus, Search, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { Badge } from '../../ui/badge';
import { Button } from '../../ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../ui/dialog';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { Textarea } from '../../ui/textarea';
import { usePortalCollection } from '../../../hooks/usePortalCollection';
import {
  companyIllustrativeMetrics,
  companyPortalModules,
  type CompanyModuleRecord,
  type CompanyPortalModuleId,
} from '../../../services/mocks/companyWorkspaceSeedData';
import { downloadDemoCsv } from '../portalDemo';

interface CompanyPortalModuleProps {
  moduleId: CompanyPortalModuleId;
  onNavigate: (page: string) => void;
}

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function CompanyPortalModule({ moduleId, onNavigate }: CompanyPortalModuleProps) {
  const module = companyPortalModules.find((item) => item.id === moduleId) ?? companyPortalModules[0];
  const collection = module.collection || 'workspace-assistant';
  const { records, updateRecords, isLoading } = usePortalCollection<CompanyModuleRecord>('company', collection, module.seed);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<CompanyModuleRecord | null>(null);
  const [assistantPrompt, setAssistantPrompt] = useState('');
  const [assistantAnswer, setAssistantAnswer] = useState('');
  const [draft, setDraft] = useState({ title: '', category: '', owner: '', description: '', amount: '', dueDate: '' });

  const visibleRecords = useMemo(() => records.filter((record) => {
    const query = searchText.trim().toLowerCase();
    const matchesText = !query || [
      record.title,
      record.category,
      record.owner,
      record.description,
      record.status,
    ].some((value) => value.toLowerCase().includes(query));
    return matchesText && (statusFilter === 'all' || record.status === statusFilter);
  }), [records, searchText, statusFilter]);

  const openCount = records.filter((record) => !module.closedStatuses.includes(record.status)).length;
  const totalAmount = records.reduce((sum, record) => sum + (record.amount ?? 0), 0);

  const saveRecord = async () => {
    if (!draft.title.trim() || !draft.category.trim() || !draft.description.trim()) {
      toast.error('Enter a name, category, and description before saving.');
      return;
    }

    const newRecord: CompanyModuleRecord = {
      id: `${module.id}-${crypto.randomUUID()}`,
      title: draft.title.trim(),
      category: draft.category.trim(),
      owner: draft.owner.trim() || 'Unassigned',
      description: draft.description.trim(),
      status: module.id === 'integrations' ? 'Setup Requested' : (module.statuses[0] ?? 'Draft'),
      createdAt: new Date().toISOString().slice(0, 10),
      ...(draft.dueDate ? { dueDate: draft.dueDate } : {}),
      ...(draft.amount && Number.isFinite(Number(draft.amount)) ? { amount: Number(draft.amount) } : {}),
    };

    const saved = await updateRecords((current) => [newRecord, ...current]);
    if (!saved) return;
    setDraft({ title: '', category: '', owner: '', description: '', amount: '', dueDate: '' });
    setDialogOpen(false);
    toast.success(module.id === 'integrations'
      ? 'Setup request saved in this browser. No external connection was created.'
      : 'Record saved to this browser’s demo data.');
  };

  const changeStatus = async (id: string, status: string) => {
    const saved = await updateRecords((current) => current.map((record) => (
      record.id === id ? { ...record, status } : record
    )));
    if (saved) toast.success(`Status updated to ${status} in this browser’s demo data.`);
  };

  const answerAssistant = () => {
    const question = assistantPrompt.trim().toLowerCase();
    if (!question) {
      toast.error('Enter a question about the sample company data.');
      return;
    }
    if (question.includes('overdue') || question.includes('risk') || question.includes('delay')) {
      setAssistantAnswer(`The illustrative dashboard shows ${companyIllustrativeMetrics.overdueDeliverables} overdue deliverables and ${companyIllustrativeMetrics.pendingClientApprovals} pending client approvals. The sample Operations Analytics Platform project is marked At Risk because data-source approvals are delayed.`);
    } else if (question.includes('revenue') || question.includes('profit') || question.includes('expense')) {
      setAssistantAnswer(`Illustrative monthly revenue is ${currency.format(companyIllustrativeMetrics.monthlyRevenue)}, monthly expenses are ${currency.format(companyIllustrativeMetrics.monthlyExpenses)}, and net operating profit is ${currency.format(companyIllustrativeMetrics.netOperatingProfit)}. These are sample figures, not accounting records.`);
    } else if (question.includes('sales') || question.includes('pipeline') || question.includes('lead')) {
      setAssistantAnswer(`The sample dashboard shows ${companyIllustrativeMetrics.salesPipeline} active pipeline opportunities. The Sales module includes fictional leads with stages and indicative values for a frontend demonstration.`);
    } else if (question.includes('client') || question.includes('customer')) {
      setAssistantAnswer(`The illustrative dashboard shows ${companyIllustrativeMetrics.activeClients} active clients and ${companyIllustrativeMetrics.newClients} new client acquisitions this month. CRM details are fictional sample records saved locally in this browser.`);
    } else if (question.includes('project') || question.includes('delivery')) {
      setAssistantAnswer(`The illustrative dashboard shows ${companyIllustrativeMetrics.activeProjects} active projects and an ${companyIllustrativeMetrics.projectCompletionRate}% completion rate. Review the Projects module for sample delivery statuses and risks.`);
    } else if (question.includes('employee') || question.includes('utilization') || question.includes('workforce')) {
      setAssistantAnswer(`The illustrative dashboard shows ${companyIllustrativeMetrics.employees} employees and ${companyIllustrativeMetrics.employeeUtilization}% utilization. Workforce records in this frontend are fictional examples.`);
    } else {
      setAssistantAnswer(`I can summarize the sample revenue, expenses, sales pipeline, clients, projects, workforce, and delivery risks. This rules-based helper does not use a connected AI model or access backend company records.`);
    }
  };

  if (module.id === 'assistant') {
    return (
      <WorkspaceShell moduleTitle={module.title} onNavigate={onNavigate}>
        <div className="mx-auto max-w-4xl space-y-6">
          <div className="rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-blue-900 p-6 text-white shadow-xl md:p-9">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
              <Bot className="h-6 w-6 text-cyan-300" />
            </div>
            <h2 className="text-2xl font-semibold md:text-3xl">Ask about your sample business</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
              A rules-based frontend preview for dashboard figures and seeded module data. It is not connected to an AI model or backend.
            </p>
            <div className="mt-6 space-y-3">
              <Label htmlFor="company-assistant-question" className="text-slate-200">Question</Label>
              <Textarea
                id="company-assistant-question"
                value={assistantPrompt}
                onChange={(event) => setAssistantPrompt(event.target.value)}
                placeholder="For example: Which delivery items are at risk?"
                className="min-h-24 border-white/20 bg-white/10 text-white placeholder:text-slate-400"
              />
              <Button onClick={answerAssistant} className="bg-cyan-300 text-slate-950 hover:bg-cyan-200">
                <Bot className="mr-2 h-4 w-4" /> Generate sample answer
              </Button>
            </div>
          </div>
          {assistantAnswer && (
            <section aria-live="polite" className="rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.06] p-5 text-sm leading-6 text-slate-300">
              <p className="mb-2 font-semibold text-cyan-200">Demo assistant response</p>
              {assistantAnswer}
            </section>
          )}
          <div className="grid gap-3 sm:grid-cols-2">
            {['Summarize monthly revenue and expenses', 'Which delivery items are at risk?', 'How many active clients and projects?', 'What is happening in the sales pipeline?'].map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => setAssistantPrompt(prompt)}
                className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-4 text-left text-sm text-slate-300 transition hover:border-cyan-300/30 hover:bg-white/[0.05]"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      </WorkspaceShell>
    );
  }

  return (
    <WorkspaceShell moduleTitle={module.title} onNavigate={onNavigate}>
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <SummaryCard label="Total records" value={records.length.toLocaleString('en-IN')} icon={<BarChart3 className="h-5 w-5" />} />
          <SummaryCard label="Open / active" value={openCount.toLocaleString('en-IN')} icon={<ShieldCheck className="h-5 w-5" />} />
          <SummaryCard label="Indicative value" value={currency.format(totalAmount)} icon={<span className="text-lg font-semibold">₹</span>} />
        </div>

        <section className="rounded-2xl border border-white/[0.07] bg-[#0e1622] p-4 shadow-sm md:p-6">
          <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-100">{module.shortTitle} workspace</h2>
              <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-400">{module.description}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={() => downloadDemoCsv(
                `rudrants-company-${module.id}-sample.csv`,
                ['Name', 'Status', 'Category', 'Owner', 'Description', 'Amount (INR)', 'Due date'],
                visibleRecords.map((record) => [record.title, record.status, record.category, record.owner, record.description, record.amount ?? '', record.dueDate ?? '']),
              )}>
                <Download className="mr-2 h-4 w-4" /> Export CSV
              </Button>
              <Button onClick={() => setDialogOpen(true)}>
                <Plus className="mr-2 h-4 w-4" /> Add {module.shortTitle}
              </Button>
            </div>
          </div>

          {module.id === 'integrations' && (
            <p className="mb-4 rounded-xl border border-amber-300/15 bg-amber-300/[0.06] p-3 text-sm text-amber-200">
              Setup requests are saved locally for demonstration only. They do not connect accounts, send credentials, or call external APIs.
            </p>
          )}
          {module.id === 'finance' && (
            <p className="mb-4 rounded-xl border border-amber-300/15 bg-amber-300/[0.06] p-3 text-sm text-amber-200">
              Sample financial records only. No payment, invoice delivery, bank transfer, or tax filing is performed.
            </p>
          )}

          <div className="mb-4 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input value={searchText} onChange={(event) => setSearchText(event.target.value)} placeholder={`Search ${module.shortTitle.toLowerCase()}...`} className="pl-9" />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger aria-label="Filter records by status" className="sm:w-56">
                <SelectValue placeholder="All statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                {module.statuses.map((status) => <SelectItem key={status} value={status}>{status}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          {isLoading ? (
            <div className="rounded-xl bg-white/[0.025] p-8 text-center text-sm text-slate-500">Loading browser-local demo records…</div>
          ) : visibleRecords.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/10 p-8 text-center text-sm text-slate-500">No matching records. Add one to start this browser-local workspace.</div>
          ) : (
            <div className="grid gap-3 xl:grid-cols-2">
              {visibleRecords.map((record) => (
                <article key={record.id} className="rounded-xl border border-white/[0.07] bg-white/[0.015] p-4 transition hover:border-cyan-300/20 hover:bg-white/[0.03]">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-slate-100">{record.title}</h3>
                        <Badge variant="outline">{record.category}</Badge>
                      </div>
                      <p className="mt-2 line-clamp-2 text-sm leading-5 text-slate-400">{record.description}</p>
                    </div>
                  </div>
                  <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    <div><dt className="text-xs text-slate-500">Owner</dt><dd className="mt-1 font-medium text-slate-300">{record.owner}</dd></div>
                    <div><dt className="text-xs text-slate-500">Created</dt><dd className="mt-1 font-medium text-slate-300">{formatDate(record.createdAt)}</dd></div>
                    {record.dueDate && <div><dt className="text-xs text-slate-500">Due</dt><dd className="mt-1 font-medium text-slate-300">{formatDate(record.dueDate)}</dd></div>}
                    {typeof record.amount === 'number' && <div><dt className="text-xs text-slate-500">Indicative value</dt><dd className="mt-1 font-medium text-slate-300">{currency.format(record.amount)}</dd></div>}
                  </dl>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3">
                    <Select value={record.status} onValueChange={(status) => void changeStatus(record.id, status)} disabled={isLoading}>
                      <SelectTrigger aria-label={`Update status for ${record.title}`} className="h-9 w-48">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {module.statuses.map((status) => <SelectItem key={status} value={status}>{status}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <Button variant="ghost" size="sm" onClick={() => setSelectedRecord(record)}>View details</Button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Add {module.shortTitle}</DialogTitle>
            <DialogDescription>
              This record is saved only in this browser&apos;s company demo data.
              {module.id === 'integrations' ? ' It creates a setup request, not a live connection.' : ''}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2"><Label htmlFor="company-record-title">Name</Label><Input id="company-record-title" value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} /></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2"><Label htmlFor="company-record-category">Category</Label><Input id="company-record-category" value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })} /></div>
              <div className="space-y-2"><Label htmlFor="company-record-owner">Owner</Label><Input id="company-record-owner" value={draft.owner} onChange={(event) => setDraft({ ...draft, owner: event.target.value })} placeholder="Unassigned" /></div>
            </div>
            <div className="space-y-2"><Label htmlFor="company-record-description">Description</Label><Textarea id="company-record-description" value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} rows={4} /></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2"><Label htmlFor="company-record-amount">Indicative amount (INR)</Label><Input id="company-record-amount" type="number" min="0" value={draft.amount} onChange={(event) => setDraft({ ...draft, amount: event.target.value })} /></div>
              <div className="space-y-2"><Label htmlFor="company-record-due">Due date</Label><Input id="company-record-due" type="date" value={draft.dueDate} onChange={(event) => setDraft({ ...draft, dueDate: event.target.value })} /></div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button onClick={() => void saveRecord()} disabled={isLoading}>Save demo record</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={selectedRecord !== null} onOpenChange={(open) => { if (!open) setSelectedRecord(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedRecord?.title}</DialogTitle>
            <DialogDescription>{selectedRecord?.category} · {selectedRecord?.status} · browser-local demo record</DialogDescription>
          </DialogHeader>
          {selectedRecord && (
            <div className="space-y-4 text-sm">
              <p className="leading-6 text-slate-700">{selectedRecord.description}</p>
              <dl className="grid gap-3 rounded-xl bg-slate-50 p-4 sm:grid-cols-2">
                <div><dt className="text-xs text-slate-500">Owner</dt><dd className="mt-1 font-medium">{selectedRecord.owner}</dd></div>
                <div><dt className="text-xs text-slate-500">Created</dt><dd className="mt-1 font-medium">{formatDate(selectedRecord.createdAt)}</dd></div>
                {selectedRecord.dueDate && <div><dt className="text-xs text-slate-500">Due date</dt><dd className="mt-1 font-medium">{formatDate(selectedRecord.dueDate)}</dd></div>}
                {typeof selectedRecord.amount === 'number' && <div><dt className="text-xs text-slate-500">Indicative value</dt><dd className="mt-1 font-medium">{currency.format(selectedRecord.amount)}</dd></div>}
                {selectedRecord.priority && <div><dt className="text-xs text-slate-500">Priority</dt><dd className="mt-1 font-medium">{selectedRecord.priority}</dd></div>}
              </dl>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </WorkspaceShell>
  );
}

function WorkspaceShell({ moduleTitle, onNavigate, children }: { moduleTitle: string; onNavigate: (page: string) => void; children: ReactNode }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-300">Company workspace</p>
          <h1 className="mt-2 text-2xl font-semibold text-white">{moduleTitle}</h1>
        </div>
        <Button variant="outline" size="sm" onClick={() => onNavigate('company-portal-dashboard')} className="border-white/10 bg-white/[0.035] text-slate-300 hover:bg-white/[0.08] hover:text-white">
          Dashboard
        </Button>
      </div>
      <div className="rounded-xl border border-cyan-300/10 bg-cyan-300/[0.035] px-4 py-3 text-xs leading-5 text-slate-400">
        Frontend preview · Sample records and changes are stored in this browser only. Production access controls and backend services are not configured.
      </div>
      {children}
    </div>
  );
}

function SummaryCard({ label, value, icon }: { label: string; value: string; icon: ReactNode }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-[#0e1622] p-5 shadow-sm">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-200">{icon}</div>
      <div><p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p><p className="mt-1 text-xl font-semibold text-slate-100">{value}</p></div>
    </div>
  );
}

function formatDate(value: string) {
  const date = new Date(`${value.slice(0, 10)}T00:00:00`);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}
