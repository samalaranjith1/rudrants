import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import {
  Activity,
  BarChart3,
  Bell,
  BookOpen,
  Briefcase,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  FileText,
  FolderKanban,
  Handshake,
  LayoutDashboard,
  Menu,
  MessageSquare,
  Search,
  Settings,
  Shield,
  UserPlus,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { BrandLogo } from '../../BrandLogo';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';
import { DemoNotificationCenter } from '../DemoNotificationCenter';
import { DemoResetButton } from '../DemoResetButton';
import { usePortalCollection } from '../../../hooks/usePortalCollection';
import { companyPortalModules, type CompanyModuleRecord, type CompanyPortalModuleId } from '../../../services/mocks/companyWorkspaceSeedData';

const periodChoices = ['2026-09', '2026-10', '2026-11', '2026-12'];
type CompanyQuickAction = 'sale' | 'expense' | 'report';

const periodContext = createContext<{
  selectedPeriod: string;
  setSelectedPeriod: (period: string) => void;
  pendingQuickAction: CompanyQuickAction | null;
  requestQuickAction: (action: CompanyQuickAction) => void;
  clearPendingQuickAction: () => void;
} | null>(null);

export function useCompanySelectedPeriod() {
  const context = useContext(periodContext);
  if (!context) throw new Error('useCompanySelectedPeriod must be used inside CompanyPortalLayout.');
  return context;
}

const primaryNavigation: { label: string; page: string; icon: typeof LayoutDashboard }[] = [
  { label: 'Dashboard', page: 'company-portal-dashboard', icon: LayoutDashboard },
  { label: 'Analytics', page: 'company-portal-analytics', icon: BarChart3 },
  { label: 'Sales', page: 'company-portal-sales', icon: Activity },
  { label: 'Expenses', page: 'company-portal-finance', icon: Wallet },
  { label: 'Projects', page: 'company-portal-projects', icon: FolderKanban },
  { label: 'Team', page: 'company-portal-employees', icon: Users },
];

const moduleIcons: Record<CompanyPortalModuleId, typeof LayoutDashboard> = {
  crm: Handshake,
  sales: Activity,
  projects: FolderKanban,
  employees: Users,
  recruitment: UserPlus,
  finance: Wallet,
  contracts: FileText,
  resources: Building2,
  support: CircleHelp,
  vendors: Briefcase,
  analytics: BarChart3,
  marketing: Activity,
  knowledge: BookOpen,
  approvals: CheckCircle2,
  organization: Building2,
  notifications: Bell,
  assistant: MessageSquare,
  integrations: Settings,
};

interface CompanyPortalLayoutProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  children: ReactNode;
}

export function CompanyPortalLayout({ currentPage, onNavigate, onLogout, children }: CompanyPortalLayoutProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(() => !primaryNavigation.some((item) => item.page === currentPage));
  const [selectedPeriod, setSelectedPeriod] = useState('2026-12');
  const [pendingQuickAction, setPendingQuickAction] = useState<CompanyQuickAction | null>(null);
  const [searchText, setSearchText] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const salesModule = companyPortalModules.find((module) => module.id === 'sales');
  const financeModule = companyPortalModules.find((module) => module.id === 'finance');
  const projectModule = companyPortalModules.find((module) => module.id === 'projects');
  const employeeModule = companyPortalModules.find((module) => module.id === 'employees');
  const { records: salesRecords } = usePortalCollection<CompanyModuleRecord>('company', salesModule?.collection ?? 'workspace-sales', salesModule?.seed ?? []);
  const { records: financeRecords } = usePortalCollection<CompanyModuleRecord>('company', financeModule?.collection ?? 'workspace-finance', financeModule?.seed ?? []);
  const { records: projectRecords } = usePortalCollection<CompanyModuleRecord>('company', projectModule?.collection ?? 'workspace-projects', projectModule?.seed ?? []);
  const { records: employeeRecords } = usePortalCollection<CompanyModuleRecord>('company', employeeModule?.collection ?? 'workspace-employees', employeeModule?.seed ?? []);

  const searchResults = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    if (!query) return [];
    const workspaceResults = companyPortalModules
      .filter((module) => (
        module.title.toLowerCase().includes(query)
        || module.description.toLowerCase().includes(query)
        || module.seed.some((record) => record.title.toLowerCase().includes(query))
      ))
      .map((module) => ({
        key: `module-${module.id}`,
        page: `company-portal-${module.id}`,
        title: module.shortTitle,
        detail: 'Open workspace',
      }));
    const records = [
      ...salesRecords.map((record) => ({ record, moduleId: 'sales' as const })),
      ...financeRecords.map((record) => ({ record, moduleId: 'finance' as const })),
      ...projectRecords.map((record) => ({ record, moduleId: 'projects' as const })),
      ...employeeRecords.map((record) => ({ record, moduleId: 'employees' as const })),
    ]
      .filter(({ record }) => [record.title, record.category, record.owner, record.description].some((value) => value.toLowerCase().includes(query)))
      .map(({ record, moduleId }) => ({
        key: record.id,
        page: `company-portal-${moduleId}`,
        title: record.title,
        detail: companyPortalModules.find((module) => module.id === moduleId)?.shortTitle ?? 'Company record',
      }));
    return [...workspaceResults, ...records].slice(0, 8);
  }, [employeeRecords, financeRecords, projectRecords, salesRecords, searchText]);

  const navigate = (page: string) => {
    setMobileNavOpen(false);
    setSearchOpen(false);
    setSearchText('');
    onNavigate(page);
  };

  const requestQuickAction = useCallback((action: CompanyQuickAction) => {
    setPendingQuickAction(action);
    if (currentPage !== 'company-portal-dashboard') {
      setMobileNavOpen(false);
      setSearchOpen(false);
      setSearchText('');
      onNavigate('company-portal-dashboard');
    }
  }, [currentPage, onNavigate]);

  const clearPendingQuickAction = useCallback(() => setPendingQuickAction(null), []);

  const secondaryModules = companyPortalModules.filter((module) => !primaryNavigation.some((item) => item.page === `company-portal-${module.id}`));
  const contextValue = useMemo(() => ({
    selectedPeriod,
    setSelectedPeriod,
    pendingQuickAction,
    requestQuickAction,
    clearPendingQuickAction,
  }), [clearPendingQuickAction, pendingQuickAction, requestQuickAction, selectedPeriod]);

  const renderNavigation = (mobile = false) => (
    <div className="flex h-full flex-col bg-[#0b111b] text-slate-300">
      <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-white/[0.07] px-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-300/10">
            <BrandLogo compact />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold tracking-wide text-white">Rudrants</p>
            <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">Company portal</p>
          </div>
        </div>
        {mobile && <Button variant="ghost" size="icon" aria-label="Close navigation" onClick={() => setMobileNavOpen(false)} className="text-slate-300 hover:bg-white/10 hover:text-white"><X className="h-4 w-4" /></Button>}
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-5">
        <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">Workspace</p>
        <nav aria-label="Company workspace" className="space-y-1">
          {primaryNavigation.map((item) => {
            const Icon = item.icon;
            const active = item.page === currentPage;
            return (
              <button
                key={item.page}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => navigate(item.page)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] transition ${
                  active ? 'bg-cyan-300/10 font-semibold text-cyan-200' : 'text-slate-400 hover:bg-white/[0.05] hover:text-white'
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-cyan-300' : 'text-slate-500'}`} />
                <span className="flex-1">{item.label}</span>
                {active && <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />}
              </button>
            );
          })}
        </nav>

        <div className="mt-7">
          <button type="button" onClick={() => setMoreOpen((open) => !open)} className="flex w-full items-center justify-between px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500 hover:text-slate-300">
            <span>More workspaces</span>
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
          </button>
          {moreOpen && (
            <nav aria-label="More company workspaces" className="space-y-1">
              {secondaryModules.map((module) => {
                const page = `company-portal-${module.id}`;
                const Icon = moduleIcons[module.id];
                const active = page === currentPage;
                return (
                  <button
                    key={module.id}
                    type="button"
                    aria-current={active ? 'page' : undefined}
                    onClick={() => navigate(page)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-xs transition ${
                      active ? 'bg-cyan-300/10 font-semibold text-cyan-200' : 'text-slate-400 hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{module.shortTitle}</span>
                  </button>
                );
              })}
            </nav>
          )}
        </div>

        <div className="mt-7">
          <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">Quick actions</p>
          <div className="space-y-1">
            <button type="button" onClick={() => requestQuickAction('sale')} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs text-slate-400 transition hover:bg-white/[0.05] hover:text-white">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300">+</span> New sale
            </button>
            <button type="button" onClick={() => requestQuickAction('expense')} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs text-slate-400 transition hover:bg-white/[0.05] hover:text-white">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-orange-400/10 text-orange-300">+</span> Add expense
            </button>
            <button type="button" onClick={() => requestQuickAction('report')} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs text-slate-400 transition hover:bg-white/[0.05] hover:text-white">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-violet-400/10 text-violet-300">+</span> Generate report
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-white/[0.07] p-3">
        <button type="button" onClick={() => navigate('company-portal-support')} className="mb-2 flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-xs text-slate-400 hover:bg-white/[0.05] hover:text-white">
          <CircleHelp className="h-4 w-4 text-slate-500" /> Help & support
        </button>
        <DemoResetButton className="mb-2 w-full justify-start border-white/10 bg-white/[0.035] text-slate-300 hover:bg-white/[0.08] hover:text-white" />
        <div className="flex items-center gap-2 rounded-xl bg-white/[0.04] px-2.5 py-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-cyan-300 to-blue-500 text-xs font-bold text-slate-950">RA</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-slate-100">Rudrants Admin</p>
            <p className="truncate text-[10px] text-slate-500">Company administrator</p>
          </div>
          <button type="button" onClick={onLogout} aria-label="Sign out" className="rounded-lg p-2 text-slate-500 transition hover:bg-white/10 hover:text-white">
            <Shield className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <periodContext.Provider value={contextValue}>
      <div className="min-h-screen bg-[#070c13] text-slate-100">
        <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] border-r border-white/[0.07] lg:block">{renderNavigation()}</aside>
        {mobileNavOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button className="absolute inset-0 bg-black/70" aria-label="Close navigation overlay" onClick={() => setMobileNavOpen(false)} />
            <aside className="absolute inset-y-0 left-0 w-72 max-w-[85vw] shadow-2xl">{renderNavigation(true)}</aside>
          </div>
        )}
        <div className="min-w-0 lg:pl-[248px]">
          <header className="sticky top-0 z-20 border-b border-white/[0.07] bg-[#080e17]/95 backdrop-blur-xl">
            <div className="flex min-h-[72px] items-center gap-3 px-4 sm:px-6">
              <Button variant="ghost" size="icon" aria-label="Open navigation" onClick={() => setMobileNavOpen(true)} className="text-slate-300 hover:bg-white/10 hover:text-white lg:hidden">
                <Menu className="h-5 w-5" />
              </Button>
              <div className="relative min-w-0 flex-1 max-w-[520px]">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <Input
                  value={searchText}
                  onFocus={() => setSearchOpen(true)}
                  onChange={(event) => { setSearchText(event.target.value); setSearchOpen(true); }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && searchResults[0]) navigate(searchResults[0].page);
                    if (event.key === 'Escape') setSearchOpen(false);
                  }}
                  placeholder="Search business, projects, clients..."
                  aria-label="Search company workspaces"
                  className="h-10 border-white/[0.08] bg-white/[0.035] pl-9 text-sm text-slate-100 placeholder:text-slate-500 focus-visible:ring-cyan-300/50"
                />
                {searchOpen && searchText.trim() && (
                  <div className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-xl border border-white/10 bg-[#111a27] p-1.5 shadow-2xl">
                    {searchResults.length ? searchResults.map((result) => (
                      <button key={result.key} type="button" onClick={() => navigate(result.page)} className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-slate-200 hover:bg-white/[0.06]">
                        <span className="truncate">{result.title}</span><span className="shrink-0 text-[10px] text-slate-500">{result.detail}</span>
                      </button>
                    )) : <p className="px-3 py-3 text-xs text-slate-500">No matching company record or workspace.</p>}
                  </div>
                )}
              </div>
              <div className="hidden items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.035] px-3 sm:flex">
                <CalendarDays className="h-4 w-4 text-slate-500" />
                <select
                  aria-label="Dashboard reporting month"
                  value={selectedPeriod}
                  onChange={(event) => setSelectedPeriod(event.target.value)}
                  className="h-10 bg-transparent text-xs font-medium text-slate-200 outline-none"
                >
                  {periodChoices.map((period) => (
                    <option key={period} value={period} className="bg-[#111a27] text-white">
                      {new Date(`${period}-01T00:00:00`).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
                    </option>
                  ))}
                </select>
                <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
              </div>
              <div className="ml-auto flex items-center gap-1 sm:gap-2">
                <button type="button" onClick={() => navigate('company-portal-notifications')} aria-label="Open activity center" className="hidden rounded-xl p-2.5 text-slate-400 hover:bg-white/[0.06] hover:text-white sm:inline-flex">
                  <MessageSquare className="h-[18px] w-[18px]" />
                </button>
                <DemoNotificationCenter portal="company" className="text-slate-300 hover:bg-white/[0.06] hover:text-white" />
                <div className="hidden h-8 w-px bg-white/10 sm:block" />
                <span className="hidden text-right sm:block">
                  <span className="block text-xs font-semibold text-slate-200">Admin</span>
                  <span className="block text-[10px] text-slate-500">Rudrants</span>
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-300/10 text-xs font-bold text-cyan-200">RA</span>
              </div>
            </div>
            <div className="flex items-center gap-2 border-t border-white/[0.07] px-4 pb-2 sm:hidden">
              <CalendarDays className="h-3.5 w-3.5 text-slate-500" />
              <span className="text-[10px] text-slate-500">Reporting period</span>
              <select aria-label="Dashboard reporting month" value={selectedPeriod} onChange={(event) => setSelectedPeriod(event.target.value)} className="ml-auto bg-transparent text-xs font-medium text-slate-200 outline-none">
                {periodChoices.map((period) => <option key={period} value={period} className="bg-[#111a27] text-white">{new Date(`${period}-01T00:00:00`).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</option>)}
              </select>
            </div>
          </header>
          <main className="min-h-[calc(100vh-72px)] px-4 py-6 sm:px-6 lg:px-8 lg:py-8" onClick={() => { if (searchOpen) setSearchOpen(false); }}>
            <div className="mx-auto w-full max-w-[1440px]">{children}</div>
          </main>
        </div>
      </div>
    </periodContext.Provider>
  );
}
