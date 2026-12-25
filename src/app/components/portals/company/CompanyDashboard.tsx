import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  ChevronRight,
  CircleHelp,
  DollarSign,
  Download,
  Landmark,
  Plus,
  TrendingUp,
  Users,
  WalletCards,
  type LucideIcon,
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { usePortalCollection } from '../../../hooks/usePortalCollection';
import {
  companyCalendarSeed,
  companyServiceRequestSeed,
  type CompanyCalendarEvent,
  type CompanyServiceRequest,
} from '../../../services/mocks/companySeedData';
import {
  companyIllustrativeMetrics,
  companyPortalModules,
  companyDashboardPeriodSeed,
  companyQuarterlyFinanceSeed,
  companySalesCategorySeed,
  type CompanyModuleRecord,
} from '../../../services/mocks/companyWorkspaceSeedData';
import { Badge } from '../../ui/badge';
import { Button } from '../../ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../ui/dialog';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { Textarea } from '../../ui/textarea';
import { useCompanySelectedPeriod } from './CompanyPortalLayout';
import { downloadDemoCsv } from '../portalDemo';

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const shortCurrency = (amount: number) => `₹${(amount / 100000).toFixed(1)}L`;
const dateLabel = (value: string) => {
  const date = new Date(`${value.slice(0, 10)}T00:00:00`);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
};

interface CompanyDashboardProps {
  onNavigate: (page: string) => void;
}

export function CompanyDashboard({ onNavigate }: CompanyDashboardProps) {
  const { selectedPeriod, pendingQuickAction, clearPendingQuickAction } = useCompanySelectedPeriod();
  const [chartRange, setChartRange] = useState<'monthly' | 'quarterly'>('monthly');
  const [teamRange, setTeamRange] = useState<'month' | 'previous'>('month');
  const [quickAction, setQuickAction] = useState<'sale' | 'expense' | null>(null);
  const [quickActionDraft, setQuickActionDraft] = useState({ title: '', category: 'Services', amount: '', dueDate: '' });
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [serviceRequestOpen, setServiceRequestOpen] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState<CompanyModuleRecord | null>(null);
  const [categoryDetails, setCategoryDetails] = useState<{ category: string; amount: number } | null>(null);
  const [newEvent, setNewEvent] = useState({ title: '', date: '', time: '' });
  const [newServiceRequest, setNewServiceRequest] = useState({
    title: '',
    category: 'Custom Software Development',
    priority: 'Medium' as CompanyServiceRequest['priority'],
    description: '',
  });

  const salesModule = companyPortalModules.find((module) => module.id === 'sales');
  const financeModule = companyPortalModules.find((module) => module.id === 'finance');
  const projectModule = companyPortalModules.find((module) => module.id === 'projects');
  const employeeModule = companyPortalModules.find((module) => module.id === 'employees');
  const analyticsModule = companyPortalModules.find((module) => module.id === 'analytics');

  const { records: salesRecords, updateRecords: updateSales, isLoading: salesLoading } = usePortalCollection<CompanyModuleRecord>(
    'company', salesModule?.collection ?? 'workspace-sales', salesModule?.seed ?? [],
  );
  const { records: financeRecords, updateRecords: updateFinance, isLoading: financeLoading } = usePortalCollection<CompanyModuleRecord>(
    'company', financeModule?.collection ?? 'workspace-finance', financeModule?.seed ?? [],
  );
  const { records: projects, isLoading: projectsLoading } = usePortalCollection<CompanyModuleRecord>(
    'company', projectModule?.collection ?? 'workspace-projects', projectModule?.seed ?? [],
  );
  const { records: employees, isLoading: employeesLoading } = usePortalCollection<CompanyModuleRecord>(
    'company', employeeModule?.collection ?? 'workspace-employees', employeeModule?.seed ?? [],
  );
  const { records: reportRecords, updateRecords: updateReports, isLoading: reportsLoading } = usePortalCollection<CompanyModuleRecord>(
    'company', analyticsModule?.collection ?? 'workspace-analytics', analyticsModule?.seed ?? [],
  );
  const { records: calendarEvents, updateRecords: updateCalendarEvents, isLoading: calendarLoading } = usePortalCollection<CompanyCalendarEvent>(
    'company', 'calendar-events', companyCalendarSeed,
  );
  const { records: serviceRequests, updateRecords: updateServiceRequests, isLoading: serviceRequestsLoading } = usePortalCollection<CompanyServiceRequest>(
    'company', 'service-requests', companyServiceRequestSeed,
  );

  const selectedPeriodData = companyDashboardPeriodSeed.find((period) => period.month === selectedPeriod)
    ?? companyDashboardPeriodSeed[companyDashboardPeriodSeed.length - 1];
  const selectedPeriodLabel = new Date(`${selectedPeriod}-01T00:00:00`).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

  const periodSales = salesRecords.filter((record) => record.dashboardMonth === selectedPeriod && record.revenueCategory);
  const periodExpenses = financeRecords.filter((record) => record.dashboardMonth === selectedPeriod && record.category === 'Expense');
  const revenue = selectedPeriodData.revenue + periodSales.reduce((sum, record) => sum + (record.amount ?? 0), 0);
  const expenses = selectedPeriodData.expenses + periodExpenses.reduce((sum, record) => sum + (record.amount ?? 0), 0);
  const netProfit = revenue - expenses;

  const monthlySeries = useMemo(() => companyDashboardPeriodSeed.map((period) => {
    const additionalRevenue = salesRecords
      .filter((record) => record.dashboardMonth === period.month && record.revenueCategory)
      .reduce((sum, record) => sum + (record.amount ?? 0), 0);
    const additionalExpenses = financeRecords
      .filter((record) => record.dashboardMonth === period.month && record.category === 'Expense')
      .reduce((sum, record) => sum + (record.amount ?? 0), 0);
    return {
      label: new Date(`${period.month}-01T00:00:00`).toLocaleDateString('en-IN', { month: 'short' }),
      revenue: (period.revenue + additionalRevenue) / 100000,
      expenses: (period.expenses + additionalExpenses) / 100000,
      selected: period.month === selectedPeriod,
    };
  }), [financeRecords, salesRecords, selectedPeriod]);

  const quarterlySeries = companyQuarterlyFinanceSeed.map((point) => ({
    ...point,
    selected: point.label === `Q${Math.floor((Number(selectedPeriod.slice(5, 7)) - 1) / 3) + 1}`,
  }));
  const chartData = chartRange === 'monthly' ? monthlySeries : quarterlySeries;

  const categoryData = useMemo(() => companySalesCategorySeed.map((category) => ({
    ...category,
    amount: category.amount + salesRecords
      .filter((record) => record.dashboardMonth === selectedPeriod && record.revenueCategory === category.category)
      .reduce((sum, record) => sum + (record.amount ?? 0), 0),
  })), [salesRecords, selectedPeriod]);
  const categoryTotal = categoryData.reduce((sum, item) => sum + item.amount, 0);
  const financeRecordsForDashboard = useMemo(() => {
    const savedIds = new Set(financeRecords.map((record) => record.id));
    return [...financeRecords, ...(financeModule?.seed ?? []).filter((record) => !savedIds.has(record.id))];
  }, [financeModule, financeRecords]);
  const categoryColors = ['#41c7b5', '#7181ff', '#e4ae59'];
  let categoryOffset = 0;
  const donutGradient = categoryData.map((item, index) => {
    const start = categoryOffset;
    categoryOffset += categoryTotal ? (item.amount / categoryTotal) * 100 : 0;
    return `${categoryColors[index % categoryColors.length]} ${start}% ${categoryOffset}%`;
  }).join(', ');

  const duePayments = financeRecordsForDashboard
    .filter((record) => record.dueDate && !['Paid', 'Reconciled'].includes(record.status))
    .sort((left, right) => (left.dueDate ?? '').localeCompare(right.dueDate ?? ''))
    .slice(0, 4);

  const projectSeedById = new Map((projectModule?.seed ?? []).map((record) => [record.id, record]));
  const projectRows = projects.slice(0, 4).map((project) => {
    const seededProgress = projectSeedById.get(project.id)?.progress;
    const statusProgress: Record<string, number> = { Planned: 18, 'In Progress': 58, Review: 82, 'At Risk': 54, Completed: 100 };
    return { ...project, displayProgress: project.progress ?? seededProgress ?? statusProgress[project.status] ?? 0 };
  });

  const employeeSeedById = new Map((employeeModule?.seed ?? []).map((record) => [record.id, record]));
  const teamRows = employees.slice(0, 4).map((employee, index) => {
    const seeded = employeeSeedById.get(employee.id);
    const currentPerformance = employee.performance ?? seeded?.performance ?? [92, 88, 74, 65][index] ?? 70;
    const previousPerformance = employee.previousPerformance ?? seeded?.previousPerformance ?? Math.max(0, currentPerformance - 3);
    return {
      ...employee,
      displayPerformance: teamRange === 'month' ? currentPerformance : previousPerformance,
      change: currentPerformance - previousPerformance,
    };
  });

  const handleSaveQuickAction = async () => {
    const amount = Number(quickActionDraft.amount);
    if (!quickActionDraft.title.trim() || !Number.isFinite(amount) || amount <= 0) {
      toast.error('Enter a name and a valid amount greater than zero.');
      return;
    }

    const createdAt = new Date().toISOString().slice(0, 10);
    if (quickAction === 'sale') {
      const newSale: CompanyModuleRecord = {
        id: `dashboard-sale-${crypto.randomUUID()}`,
        title: quickActionDraft.title.trim(),
        status: 'Won',
        category: 'Dashboard sale',
        owner: 'Sales team',
        description: `Sale added from the Company Dashboard for ${selectedPeriodLabel}.`,
        createdAt,
        amount,
        revenueCategory: quickActionDraft.category,
        dashboardMonth: selectedPeriod,
      };
      const saved = await updateSales((current) => [newSale, ...current]);
      if (!saved) return;
      toast.success('Sale saved to the browser-local Sales workspace and dashboard.');
    } else if (quickAction === 'expense') {
      const newExpense: CompanyModuleRecord = {
        id: `dashboard-expense-${crypto.randomUUID()}`,
        title: quickActionDraft.title.trim(),
        status: 'Pending Approval',
        category: 'Expense',
        owner: 'Finance',
        description: `Expense added from the Company Dashboard for ${selectedPeriodLabel}.`,
        createdAt,
        amount,
        dashboardMonth: selectedPeriod,
        ...(quickActionDraft.dueDate ? { dueDate: quickActionDraft.dueDate } : {}),
      };
      const saved = await updateFinance((current) => [newExpense, ...current]);
      if (!saved) return;
      toast.success('Expense saved to the browser-local Finance workspace and dashboard.');
    }

    setQuickAction(null);
    setQuickActionDraft({ title: '', category: 'Services', amount: '', dueDate: '' });
  };

  const handleGenerateReport = useCallback(async () => {
    const report: CompanyModuleRecord = {
      id: `report-${crypto.randomUUID()}`,
      title: `Company performance · ${selectedPeriodLabel}`,
      status: 'Ready',
      category: 'Dashboard report',
      owner: 'Rudrants Admin',
      description: `Illustrative revenue ${currency.format(revenue)}, expenses ${currency.format(expenses)}, and net operating profit ${currency.format(netProfit)}.`,
      createdAt: new Date().toISOString().slice(0, 10),
      amount: revenue,
    };
    const saved = await updateReports((current) => [report, ...current]);
    if (!saved) return;
    downloadDemoCsv(
      `rudrants-company-performance-${selectedPeriod}.csv`,
      ['Area', 'Metric', 'Value', 'Reporting month'],
      [
        ['Finance', 'Revenue (INR)', revenue, selectedPeriod],
        ['Finance', 'Expenses (INR)', expenses, selectedPeriod],
        ['Finance', 'Net operating profit (INR)', netProfit, selectedPeriod],
        ['Projects', 'Active projects', selectedPeriodData.activeProjects, selectedPeriod],
        ['Projects', 'Completion rate (%)', selectedPeriodData.completionRate, selectedPeriod],
        ['Clients', 'Active clients', companyIllustrativeMetrics.activeClients, selectedPeriod],
        ['Workforce', 'Employees', companyIllustrativeMetrics.employees, selectedPeriod],
      ],
    );
    toast.success('Report saved to the browser-local Analytics workspace and downloaded as CSV.');
  }, [expenses, netProfit, revenue, selectedPeriod, selectedPeriodData, selectedPeriodLabel, updateReports]);

  useEffect(() => {
    if (!pendingQuickAction) return;
    if (pendingQuickAction === 'report') {
      if (reportsLoading) return;
      clearPendingQuickAction();
      void handleGenerateReport();
      return;
    }
    setQuickAction(pendingQuickAction);
    clearPendingQuickAction();
  }, [clearPendingQuickAction, handleGenerateReport, pendingQuickAction, reportsLoading]);

  const handleAddEvent = async () => {
    if (!newEvent.title.trim() || !newEvent.date || !newEvent.time) {
      toast.error('Enter an event name, date, and time.');
      return;
    }
    if (newEvent.date < new Date().toISOString().slice(0, 10)) {
      toast.error('Choose today or a future date.');
      return;
    }
    const saved = await updateCalendarEvents((current) => [...current, {
      ...newEvent,
      id: crypto.randomUUID(),
      title: newEvent.title.trim(),
    }]);
    if (!saved) return;
    setNewEvent({ title: '', date: '', time: '' });
    setCalendarOpen(false);
    toast.success('Event saved in this browser. No external calendar invitation was sent.');
  };

  const handleServiceRequest = async () => {
    if (!newServiceRequest.title.trim() || !newServiceRequest.description.trim()) {
      toast.error('Enter a request title and describe the support you need.');
      return;
    }
    const saved = await updateServiceRequests((current) => [{
      ...newServiceRequest,
      id: `CSR-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      title: newServiceRequest.title.trim(),
      description: newServiceRequest.description.trim(),
      status: 'Submitted',
      createdAt: new Date().toISOString(),
    }, ...current]);
    if (!saved) return;
    setNewServiceRequest({ title: '', category: 'Custom Software Development', priority: 'Medium', description: '' });
    setServiceRequestOpen(false);
    toast.success('Service request saved in this browser. No work order was sent.');
  };

  const isQuickActionLoading = quickAction === 'sale' ? salesLoading : financeLoading;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" /> Company overview
          </div>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">Business dashboard</h1>
          <p className="mt-1 text-sm text-slate-400">A live view of your company&apos;s financial and operational health.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => setQuickAction('sale')} className="bg-emerald-400/15 text-emerald-200 hover:bg-emerald-400/25">
            <Plus className="mr-2 h-4 w-4" /> New sale
          </Button>
          <Button onClick={() => setQuickAction('expense')} className="bg-orange-400/15 text-orange-200 hover:bg-orange-400/25">
            <Plus className="mr-2 h-4 w-4" /> Add expense
          </Button>
          <Button variant="outline" onClick={() => setCalendarOpen(true)} className="border-white/10 bg-white/[0.035] text-slate-300 hover:bg-white/[0.08] hover:text-white">
            <CalendarDays className="mr-2 h-4 w-4" /> Calendar
          </Button>
          <Button variant="outline" onClick={() => setServiceRequestOpen(true)} className="border-white/10 bg-white/[0.035] text-slate-300 hover:bg-white/[0.08] hover:text-white">
            <CircleHelpIcon /> Request service
          </Button>
          <Button onClick={() => void handleGenerateReport()} disabled={reportsLoading} className="bg-cyan-300 text-slate-950 hover:bg-cyan-200">
            <Download className="mr-2 h-4 w-4" /> Generate report
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2 text-[11px] text-slate-500">
        <span className="rounded-full border border-amber-300/20 bg-amber-300/[0.07] px-2.5 py-1 font-medium text-amber-200">Illustrative demo data</span>
        Figures are sample values, not actual company financial or workforce data.
      </div>

      <div className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-4">
        <KpiCard label="Total revenue" value={shortCurrency(revenue)} detail={`${selectedPeriodLabel} · +8.4% vs previous`} icon={DollarSign} accent="emerald" trend="up" />
        <KpiCard label="Total expenses" value={shortCurrency(expenses)} detail={`${selectedPeriodLabel} · within plan`} icon={WalletCards} accent="orange" trend="down" />
        <KpiCard label="Net operating profit" value={shortCurrency(netProfit)} detail={`${selectedPeriodLabel} · illustrative`} icon={TrendingUp} accent="blue" trend="up" />
        <KpiCard label="Active projects" value={selectedPeriodData.activeProjects.toString()} detail={`${selectedPeriodData.completionRate}% portfolio completion`} icon={BriefcaseBusiness} accent="violet" trend="up" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MiniMetric label="Active clients" value={companyIllustrativeMetrics.activeClients.toString()} note={`${companyIllustrativeMetrics.newClients} added this month`} />
        <MiniMetric label="Employees" value={companyIllustrativeMetrics.employees.toString()} note={`${companyIllustrativeMetrics.employeeUtilization}% utilization`} />
        <MiniMetric label="Sales pipeline" value={companyIllustrativeMetrics.salesPipeline.toString()} note="active opportunities" />
        <MiniMetric label="Outstanding" value={shortCurrency(companyIllustrativeMetrics.outstanding)} note="unpaid invoices · sample" />
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(320px,0.9fr)]">
        <Panel
          title="Revenue & expenses"
          subtitle="Income and operating costs over time"
          action={(
            <div className="flex rounded-lg border border-white/[0.08] bg-black/20 p-1">
              {(['monthly', 'quarterly'] as const).map((range) => (
                <button key={range} type="button" onClick={() => setChartRange(range)} className={`rounded-md px-3 py-1.5 text-[11px] font-medium capitalize transition ${chartRange === range ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-slate-200'}`}>
                  {range}
                </button>
              ))}
            </div>
          )}
        >
          <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <span className="flex items-center gap-2 text-slate-400"><span className="h-2 w-2 rounded-full bg-cyan-300" /> Revenue</span>
            <span className="flex items-center gap-2 text-slate-400"><span className="h-2 w-2 rounded-full bg-indigo-400" /> Expenses</span>
            <span className="ml-auto text-[11px] text-slate-500">Values in INR lakhs</span>
          </div>
          <div className="relative h-[220px] border-b border-l border-white/[0.08] pl-2">
            {[25, 50, 75, 100].map((line) => (
              <div key={line} className="absolute left-2 right-0 border-t border-dashed border-white/[0.06]" style={{ bottom: `${line}%` }} />
            ))}
            <div className="relative z-[1] flex h-full items-end justify-around gap-3 px-2 sm:gap-6">
              {chartData.map((point) => {
                const max = Math.max(...chartData.map((item) => item.revenue), 1);
                const revenueHeight = Math.max((point.revenue / max) * 92, 4);
                const expenseHeight = Math.max((point.expenses / max) * 92, 4);
                return (
                  <div key={point.label} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end">
                    <div className="mb-2 flex h-[calc(100%-24px)] w-full items-end justify-center gap-1.5 sm:gap-2">
                      <div title={`Revenue: ₹${point.revenue.toFixed(1)}L`} className={`w-5 rounded-t-md bg-gradient-to-t from-cyan-600 to-cyan-300 transition-all sm:w-8 ${point.selected ? 'opacity-100 shadow-[0_0_18px_rgba(103,232,249,0.2)]' : 'opacity-65'}`} style={{ height: `${revenueHeight}%` }} />
                      <div title={`Expenses: ₹${point.expenses.toFixed(1)}L`} className={`w-5 rounded-t-md bg-gradient-to-t from-indigo-700 to-indigo-400 transition-all sm:w-8 ${point.selected ? 'opacity-100' : 'opacity-65'}`} style={{ height: `${expenseHeight}%` }} />
                    </div>
                    <span className={`h-5 text-[11px] ${point.selected ? 'font-semibold text-cyan-200' : 'text-slate-500'}`}>{point.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
            <span>Reporting period: {selectedPeriodLabel}</span>
            <span className="inline-flex items-center gap-1 text-emerald-300"><ArrowUpRight className="h-3.5 w-3.5" /> 8.4% vs previous period</span>
          </div>
        </Panel>

        <Panel title="Cash flow" subtitle={`Net inflow · ${selectedPeriodLabel}`} action={<button type="button" onClick={() => onNavigate('company-portal-finance')} className="text-xs font-medium text-cyan-300 hover:text-cyan-200">Details <ChevronRight className="ml-1 inline h-3.5 w-3.5" /></button>}>
          <div className="flex items-center gap-5">
            <div className="flex h-40 flex-1 items-end justify-around border-b border-white/[0.08] pb-1">
              {monthlySeries.map((point) => {
                const max = Math.max(...monthlySeries.map((item) => item.revenue), 1);
                return (
                  <div key={point.label} className="flex h-full flex-1 items-end justify-center gap-1">
                    <div title={`Revenue ₹${point.revenue.toFixed(1)}L`} className={`w-3 rounded-t bg-cyan-400/90 sm:w-4 ${point.selected ? 'shadow-[0_0_12px_rgba(103,232,249,0.18)]' : 'opacity-60'}`} style={{ height: `${Math.max((point.revenue / max) * 100, 4)}%` }} />
                    <div title={`Expenses ₹${point.expenses.toFixed(1)}L`} className={`w-3 rounded-t bg-indigo-400/90 sm:w-4 ${point.selected ? '' : 'opacity-60'}`} style={{ height: `${Math.max((point.expenses / max) * 100, 4)}%` }} />
                  </div>
                );
              })}
            </div>
            <div className="w-[116px] space-y-4">
              <CashFlowValue label="Incoming" amount={revenue} color="text-cyan-300" />
              <CashFlowValue label="Outgoing" amount={expenses} color="text-indigo-300" />
              <div className="border-t border-white/[0.08] pt-3"><CashFlowValue label="Net flow" amount={netProfit} color="text-emerald-300" /></div>
            </div>
          </div>
          <div className="mt-3 flex justify-center gap-4 text-[10px] text-slate-500"><span>Revenue</span><span>Expenses</span></div>
        </Panel>
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)]">
        <Panel
          title="Upcoming payments"
          subtitle="Receivables and payables requiring attention"
          action={<button type="button" onClick={() => onNavigate('company-portal-finance')} className="text-xs font-medium text-cyan-300 hover:text-cyan-200">View all <ChevronRight className="ml-1 inline h-3.5 w-3.5" /></button>}
        >
          {financeLoading ? <LoadingLine /> : duePayments.length === 0 ? <EmptyLine text="No payments with a due date." /> : (
            <div className="divide-y divide-white/[0.06]">
              {duePayments.map((payment) => (
                <button key={payment.id} type="button" onClick={() => setPaymentDetails(payment)} className="flex w-full items-center gap-3 py-3 text-left transition hover:bg-white/[0.025]">
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${payment.category === 'Receivable' ? 'bg-cyan-300/10 text-cyan-300' : 'bg-orange-300/10 text-orange-300'}`}>
                    {payment.category === 'Receivable' ? <ArrowDownRight className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-medium text-slate-200">{payment.title}</span>
                    <span className="mt-1 block text-[10px] text-slate-500">{payment.category} · due {payment.dueDate ? dateLabel(payment.dueDate) : 'not set'}</span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block text-xs font-semibold text-slate-100">{currency.format(payment.amount ?? 0)}</span>
                    <span className={`mt-1 block text-[10px] ${payment.status === 'Overdue' ? 'text-rose-300' : 'text-amber-300'}`}>{payment.status}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </Panel>

        <Panel title="Sales by category" subtitle="Illustrative revenue distribution">
          <div className="flex items-center justify-center gap-6 py-2">
            <button type="button" aria-label="View sales category breakdown" onClick={() => setCategoryDetails({ category: 'All categories', amount: categoryTotal })} className="relative h-36 w-36 shrink-0 rounded-full transition hover:scale-[1.03]" style={{ background: `conic-gradient(${donutGradient})` }}>
              <span className="absolute inset-[18px] flex flex-col items-center justify-center rounded-full bg-[#111a27]">
                <span className="text-[10px] text-slate-500">Total sales</span>
                <span className="mt-1 text-lg font-semibold text-white">{shortCurrency(categoryTotal)}</span>
              </span>
            </button>
            <div className="min-w-0 flex-1 space-y-3">
              {categoryData.map((item, index) => (
                <button key={item.id} type="button" onClick={() => setCategoryDetails(item)} className="flex w-full items-center gap-2 text-left">
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: categoryColors[index % categoryColors.length] }} />
                  <span className="min-w-0 flex-1 truncate text-xs text-slate-400">{item.category}</span>
                  <span className="text-xs font-medium text-slate-200">{shortCurrency(item.amount)}</span>
                </button>
              ))}
            </div>
          </div>
          <p className="mt-3 text-center text-[10px] text-slate-500">Select the chart or category for a breakdown.</p>
        </Panel>
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)]">
        <Panel title="Project status" subtitle="Delivery progress across active projects" action={<button type="button" onClick={() => onNavigate('company-portal-projects')} className="text-xs font-medium text-cyan-300 hover:text-cyan-200">All projects <ChevronRight className="ml-1 inline h-3.5 w-3.5" /></button>}>
          {projectsLoading ? <LoadingLine /> : projectRows.length === 0 ? <EmptyLine text="No projects to display yet." /> : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left">
                <thead><tr className="border-b border-white/[0.07] text-[10px] uppercase tracking-wider text-slate-500"><th className="pb-3 font-medium">Project</th><th className="pb-3 font-medium">Owner</th><th className="pb-3 font-medium">Progress</th><th className="pb-3 font-medium">Status</th></tr></thead>
                <tbody>
                  {projectRows.map((project) => (
                    <tr key={project.id} className="border-b border-white/[0.045] last:border-0">
                      <td className="max-w-[200px] py-3 pr-4"><span className="block truncate text-xs font-medium text-slate-200">{project.title}</span><span className="mt-1 block truncate text-[10px] text-slate-500">{project.category}</span></td>
                      <td className="py-3 pr-4 text-xs text-slate-400">{project.owner}</td>
                      <td className="w-36 py-3 pr-4">
                        <div className="flex items-center gap-2"><div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.08]"><div className="h-full rounded-full bg-cyan-300" style={{ width: `${project.displayProgress}%` }} /></div><span className="text-[10px] text-slate-400">{project.displayProgress}%</span></div>
                      </td>
                      <td className="py-3"><StatusBadge status={project.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>

        <Panel
          title="Team performance"
          subtitle="Team score · illustrative"
          action={(
            <div className="flex rounded-lg border border-white/[0.08] bg-black/20 p-1">
              <button type="button" onClick={() => setTeamRange('month')} className={`rounded-md px-2.5 py-1 text-[10px] ${teamRange === 'month' ? 'bg-white/10 text-white' : 'text-slate-500'}`}>This month</button>
              <button type="button" onClick={() => setTeamRange('previous')} className={`rounded-md px-2.5 py-1 text-[10px] ${teamRange === 'previous' ? 'bg-white/10 text-white' : 'text-slate-500'}`}>Last month</button>
            </div>
          )}
        >
          {employeesLoading ? <LoadingLine /> : teamRows.length === 0 ? <EmptyLine text="No team members to display yet." /> : (
            <div className="space-y-4">
              {teamRows.map((member, index) => (
                <div key={member.id} className="flex items-center gap-3">
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${['bg-blue-400/15 text-blue-200', 'bg-violet-400/15 text-violet-200', 'bg-emerald-400/15 text-emerald-200', 'bg-orange-400/15 text-orange-200'][index % 4]}`}>{member.title.split(' ').map((part) => part[0]).slice(0, 2).join('')}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-medium text-slate-200">{member.title}</span>
                    <span className="block truncate text-[10px] text-slate-500">{member.category.split('·')[0].trim()}</span>
                  </span>
                  <span className="w-[92px]">
                    <span className="flex items-center justify-between text-[10px]"><span className="font-semibold text-slate-200">{member.displayPerformance}%</span><span className={member.change >= 0 ? 'text-emerald-300' : 'text-rose-300'}>{member.change >= 0 ? '+' : ''}{teamRange === 'month' ? member.change : -member.change}%</span></span>
                    <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-white/[0.08]"><span className="block h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-400" style={{ width: `${member.displayPerformance}%` }} /></span>
                  </span>
                </div>
              ))}
              <button type="button" onClick={() => onNavigate('company-portal-employees')} className="mt-1 flex w-full items-center justify-center gap-1 border-t border-white/[0.06] pt-3 text-xs font-medium text-cyan-300 hover:text-cyan-200">View team directory <ChevronRight className="h-3.5 w-3.5" /></button>
            </div>
          )}
        </Panel>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="Service requests" subtitle="Browser-local requests and current status" action={<button type="button" onClick={() => setServiceRequestOpen(true)} className="text-xs font-medium text-cyan-300 hover:text-cyan-200"><Plus className="mr-1 inline h-3.5 w-3.5" />New request</button>}>
          {serviceRequestsLoading ? <LoadingLine /> : serviceRequests.length === 0 ? <EmptyLine text="No sample service requests yet." /> : (
            <div className="space-y-2">
              {serviceRequests.slice(0, 3).map((request) => (
                <div key={request.id} className="flex items-center gap-3 rounded-xl bg-white/[0.025] px-3 py-2.5">
                  <CircleHelpIcon />
                  <div className="min-w-0 flex-1"><p className="truncate text-xs font-medium text-slate-200">{request.title}</p><p className="mt-1 text-[10px] text-slate-500">{request.category} · {dateLabel(request.createdAt)}</p></div>
                  <StatusBadge status={request.status} />
                </div>
              ))}
            </div>
          )}
          <p className="mt-3 text-[10px] text-slate-500">Submitting a request stores a demo record only; it does not dispatch work.</p>
        </Panel>

        <Panel title="Investor snapshot" subtitle="Previously available illustrative overview" action={<Landmark className="h-4 w-4 text-slate-500" />}>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { name: 'Venture Capital Partners', amount: '₹2.5Cr', type: 'Series A · 15%' },
              { name: 'Angel Investment Group', amount: '₹1.2Cr', type: 'Seed · 8%' },
              { name: 'Tech Ventures LLC', amount: '₹80L', type: 'Seed · 5%' },
            ].map((investor) => (
              <div key={investor.name} className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3">
                <p className="text-[10px] leading-4 text-slate-500">{investor.name}</p>
                <p className="mt-2 text-base font-semibold text-slate-100">{investor.amount}</p>
                <p className="mt-1 text-[10px] text-slate-500">{investor.type}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[10px] text-slate-500">Illustrative historical snapshot; not a current cap table.</p>
        </Panel>
      </div>

      <Dialog open={quickAction !== null} onOpenChange={(open) => { if (!open) setQuickAction(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{quickAction === 'sale' ? 'Add a sale' : 'Add an expense'}</DialogTitle>
            <DialogDescription>Saved in this browser&apos;s demo data only. No payment or accounting action is performed.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2"><Label htmlFor="dashboard-action-title">Name</Label><Input id="dashboard-action-title" value={quickActionDraft.title} onChange={(event) => setQuickActionDraft({ ...quickActionDraft, title: event.target.value })} placeholder={quickAction === 'sale' ? 'Client or sale name' : 'Expense name'} /></div>
            {quickAction === 'sale' && (
              <div className="space-y-2">
                <Label htmlFor="dashboard-sale-category">Revenue category</Label>
                <Select value={quickActionDraft.category} onValueChange={(category) => setQuickActionDraft({ ...quickActionDraft, category })}>
                  <SelectTrigger id="dashboard-sale-category"><SelectValue /></SelectTrigger>
                  <SelectContent>{companySalesCategorySeed.map((item) => <SelectItem key={item.id} value={item.category}>{item.category}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2"><Label htmlFor="dashboard-action-amount">Amount (INR)</Label><Input id="dashboard-action-amount" type="number" min="1" step="1" value={quickActionDraft.amount} onChange={(event) => setQuickActionDraft({ ...quickActionDraft, amount: event.target.value })} /></div>
              {quickAction === 'expense' && <div className="space-y-2"><Label htmlFor="dashboard-action-due">Due date (optional)</Label><Input id="dashboard-action-due" type="date" value={quickActionDraft.dueDate} onChange={(event) => setQuickActionDraft({ ...quickActionDraft, dueDate: event.target.value })} /></div>}
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setQuickAction(null)}>Cancel</Button>
              <Button onClick={() => void handleSaveQuickAction()} disabled={isQuickActionLoading}>{isQuickActionLoading ? 'Saving…' : `Save ${quickAction === 'sale' ? 'sale' : 'expense'}`}</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={calendarOpen} onOpenChange={setCalendarOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Company calendar</DialogTitle><DialogDescription>Calendar events are saved in this browser. No external invitations are sent.</DialogDescription></DialogHeader>
          {calendarEvents.length > 0 && <div className="mb-4 space-y-2">{calendarEvents.slice(0, 3).map((event) => <div key={event.id} className="flex items-center gap-3 rounded-lg bg-slate-50 p-3 text-sm"><CalendarDays className="h-4 w-4 text-blue-600" /><span className="flex-1">{event.title}</span><span className="text-xs text-slate-500">{dateLabel(event.date)} · {event.time}</span></div>)}</div>}
          <div className="space-y-3">
            <div className="space-y-2"><Label htmlFor="company-event-title">Event name</Label><Input id="company-event-title" value={newEvent.title} onChange={(event) => setNewEvent({ ...newEvent, title: event.target.value })} /></div>
            <div className="grid gap-3 sm:grid-cols-2"><div className="space-y-2"><Label htmlFor="company-event-date">Date</Label><Input id="company-event-date" type="date" value={newEvent.date} onChange={(event) => setNewEvent({ ...newEvent, date: event.target.value })} /></div><div className="space-y-2"><Label htmlFor="company-event-time">Time</Label><Input id="company-event-time" type="time" value={newEvent.time} onChange={(event) => setNewEvent({ ...newEvent, time: event.target.value })} /></div></div>
            <Button className="w-full" onClick={() => void handleAddEvent()} disabled={calendarLoading}>Save event</Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={serviceRequestOpen} onOpenChange={setServiceRequestOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Request a company service</DialogTitle><DialogDescription>This creates a browser-local demo request only; it does not dispatch work or contact Rudrants.</DialogDescription></DialogHeader>
          <div className="space-y-3">
            <div className="space-y-2"><Label htmlFor="company-request-title">Request title</Label><Input id="company-request-title" value={newServiceRequest.title} onChange={(event) => setNewServiceRequest({ ...newServiceRequest, title: event.target.value })} /></div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2"><Label htmlFor="company-request-category">Service category</Label><Select value={newServiceRequest.category} onValueChange={(category) => setNewServiceRequest({ ...newServiceRequest, category })}><SelectTrigger id="company-request-category"><SelectValue /></SelectTrigger><SelectContent>{['Custom Software Development', 'AI & Agentic AI', 'Cloud & DevOps', 'Testing & Quality Engineering', 'Application Maintenance'].map((category) => <SelectItem key={category} value={category}>{category}</SelectItem>)}</SelectContent></Select></div>
              <div className="space-y-2"><Label htmlFor="company-request-priority">Priority</Label><Select value={newServiceRequest.priority} onValueChange={(priority) => { if (isServicePriority(priority)) setNewServiceRequest({ ...newServiceRequest, priority }); }}><SelectTrigger id="company-request-priority"><SelectValue /></SelectTrigger><SelectContent>{(['Low', 'Medium', 'High'] as const).map((priority) => <SelectItem key={priority} value={priority}>{priority}</SelectItem>)}</SelectContent></Select></div>
            </div>
            <div className="space-y-2"><Label htmlFor="company-request-description">Description</Label><Textarea id="company-request-description" value={newServiceRequest.description} onChange={(event) => setNewServiceRequest({ ...newServiceRequest, description: event.target.value })} rows={4} /></div>
            <Button className="w-full" onClick={() => void handleServiceRequest()} disabled={serviceRequestsLoading}>Save demo request</Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={paymentDetails !== null} onOpenChange={(open) => { if (!open) setPaymentDetails(null); }}>
        <DialogContent>
          <DialogHeader><DialogTitle>{paymentDetails?.title}</DialogTitle><DialogDescription>{paymentDetails?.category} · browser-local finance record</DialogDescription></DialogHeader>
          {paymentDetails && <div className="space-y-4 text-sm"><p className="text-slate-600">{paymentDetails.description}</p><div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-4"><span className="text-slate-500">Amount</span><span className="text-right font-semibold">{currency.format(paymentDetails.amount ?? 0)}</span><span className="text-slate-500">Due date</span><span className="text-right font-medium">{paymentDetails.dueDate ? dateLabel(paymentDetails.dueDate) : 'Not set'}</span><span className="text-slate-500">Status</span><span className="text-right font-medium">{paymentDetails.status}</span></div><Button className="w-full" onClick={() => { setPaymentDetails(null); onNavigate('company-portal-finance'); }}>Open Finance workspace</Button></div>}
        </DialogContent>
      </Dialog>

      <Dialog open={categoryDetails !== null} onOpenChange={(open) => { if (!open) setCategoryDetails(null); }}>
        <DialogContent>
          <DialogHeader><DialogTitle>{categoryDetails?.category}</DialogTitle><DialogDescription>Illustrative sales distribution for {selectedPeriodLabel}.</DialogDescription></DialogHeader>
          {categoryDetails && <div className="rounded-xl bg-slate-50 p-5 text-center"><p className="text-2xl font-semibold text-slate-900">{currency.format(categoryDetails.amount)}</p><p className="mt-1 text-sm text-slate-500">{categoryDetails.category === 'All categories' ? 'Total across sample sales categories' : 'Sample category revenue'}</p></div>}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function KpiCard({ label, value, detail, icon: Icon, accent, trend }: { label: string; value: string; detail: string; icon: LucideIcon; accent: string; trend: 'up' | 'down' }) {
  const Trend = trend === 'up' ? ArrowUpRight : ArrowDownRight;
  const colorClasses: Record<string, string> = {
    emerald: 'bg-emerald-400/10 text-emerald-300 ring-emerald-300/10',
    orange: 'bg-orange-400/10 text-orange-300 ring-orange-300/10',
    blue: 'bg-blue-400/10 text-blue-300 ring-blue-300/10',
    violet: 'bg-violet-400/10 text-violet-300 ring-violet-300/10',
  };
  return (
    <section className="rounded-2xl border border-white/[0.07] bg-[#0e1622] p-4 shadow-[0_12px_30px_rgba(0,0,0,0.12)] sm:p-5">
      <div className="flex items-start justify-between">
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ring-1 ${colorClasses[accent]}`}><Icon className="h-5 w-5" /></span>
        <span className={`flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-medium ${trend === 'up' ? 'bg-emerald-400/[0.08] text-emerald-300' : 'bg-orange-400/[0.08] text-orange-300'}`}><Trend className="h-3 w-3" />{trend === 'up' ? 'On track' : 'Planned'}</span>
      </div>
      <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.13em] text-slate-500">{label}</p>
      <p className="mt-1 text-[26px] font-semibold tracking-tight text-white">{value}</p>
      <p className="mt-1 truncate text-[11px] text-slate-500">{detail}</p>
    </section>
  );
}

function MiniMetric({ label, value, note }: { label: string; value: string; note: string }) {
  return <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] px-4 py-3"><p className="text-[10px] font-medium uppercase tracking-wider text-slate-500">{label}</p><div className="mt-1 flex items-baseline justify-between gap-2"><p className="text-lg font-semibold text-slate-100">{value}</p><p className="truncate text-[10px] text-slate-500">{note}</p></div></div>;
}

function Panel({ title, subtitle, action, children }: { title: string; subtitle: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-white/[0.07] bg-[#0e1622] p-4 shadow-[0_12px_30px_rgba(0,0,0,0.12)] sm:p-5">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div><h2 className="text-sm font-semibold text-slate-100">{title}</h2><p className="mt-1 text-[11px] text-slate-500">{subtitle}</p></div>
        {action}
      </div>
      {children}
    </section>
  );
}

function CashFlowValue({ label, amount, color }: { label: string; amount: number; color: string }) {
  return <div><p className="text-[10px] text-slate-500">{label}</p><p className={`mt-1 text-sm font-semibold ${color}`}>{shortCurrency(amount)}</p></div>;
}

function StatusBadge({ status }: { status: string }) {
  const tone = status === 'At Risk' || status === 'Overdue' ? 'border-rose-300/15 bg-rose-300/[0.08] text-rose-200'
    : status === 'Completed' || status === 'Paid' ? 'border-emerald-300/15 bg-emerald-300/[0.08] text-emerald-200'
      : status === 'Review' || status === 'Pending Approval' || status === 'Submitted' ? 'border-amber-300/15 bg-amber-300/[0.08] text-amber-200'
        : 'border-cyan-300/15 bg-cyan-300/[0.08] text-cyan-200';
  return <Badge variant="outline" className={`whitespace-nowrap border px-2 py-0.5 text-[9px] font-medium ${tone}`}>{status}</Badge>;
}

function LoadingLine() {
  return <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-6 text-center text-xs text-slate-500">Loading browser-local demo records…</div>;
}

function EmptyLine({ text }: { text: string }) {
  return <div className="rounded-xl border border-dashed border-white/10 px-4 py-6 text-center text-xs text-slate-500">{text}</div>;
}

function CircleHelpIcon() {
  return <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-300/10 text-blue-200"><CircleHelp className="h-4 w-4" /></span>;
}

function isServicePriority(value: string): value is CompanyServiceRequest['priority'] {
  return value === 'Low' || value === 'Medium' || value === 'High';
}
