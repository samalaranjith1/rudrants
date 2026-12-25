import { useMemo, useState, type ReactNode } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock3,
  DollarSign,
  FileCheck2,
  FileText,
  FolderOpen,
  HelpCircle,
  Home,
  Image,
  LogOut,
  Menu,
  MessageSquare,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { Badge } from '../../ui/badge';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';
import { Progress } from '../../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { BrandLogo } from '../../BrandLogo';
import { DemoNotificationCenter } from '../DemoNotificationCenter';
import { DemoPreferencesButton } from '../DemoPreferencesButton';
import { DemoResetButton } from '../DemoResetButton';
import { downloadDemoCsv } from '../portalDemo';
import { usePortalCollection } from '../../../hooks/usePortalCollection';
import {
  clientInvoiceSeed,
  clientProjectSeed,
  clientSupportTicketSeed,
  type ClientInvoice,
  type ClientProject,
  type ClientSupportTicket,
} from '../../../services/mocks/clientSeedData';

interface ClientDashboardProps {
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

const navigationItems = [
  { title: 'Dashboard', page: 'client-portal-dashboard', icon: Home },
  { title: 'Projects', page: 'client-portal-projects', icon: FolderOpen },
  { title: 'Services catalog', page: 'client-portal-services', icon: Briefcase },
  { title: 'Proposals', page: 'client-portal-proposals', icon: FileCheck2 },
  { title: 'Contracts', page: 'client-portal-contracts', icon: FileText },
  { title: 'Documents', page: 'client-portal-documents', icon: Building2 },
  { title: 'Change requests', page: 'client-portal-changes', icon: RefreshCw },
  { title: 'Invoices & payments', page: 'client-portal-invoices', icon: DollarSign },
  { title: 'Messages & meetings', page: 'client-portal-messages', icon: MessageSquare },
  { title: 'Support desk', page: 'client-portal-tickets', icon: HelpCircle },
  { title: 'Reports & analytics', page: 'client-portal-reports', icon: BarChart3 },
  { title: 'Company profile', page: 'client-portal-profile', icon: Users },
  { title: 'Help center', page: 'client-portal-help', icon: BookOpen },
];

const formatCurrency = (amount: number) => new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
}).format(amount);

function formatDate(value: string) {
  const date = new Date(`${value.slice(0, 10)}T00:00:00`);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function ClientDashboard({ onNavigate, onLogout }: ClientDashboardProps) {
  const { records: projects } = usePortalCollection<ClientProject>('client', 'projects', clientProjectSeed);
  const { records: invoices } = usePortalCollection<ClientInvoice>('client', 'invoices', clientInvoiceSeed);
  const { records: supportTickets } = usePortalCollection<ClientSupportTicket>('client', 'support-tickets', clientSupportTicketSeed);
  const [searchText, setSearchText] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const activeProjects = projects.filter((project) => project.status !== 'Completed');
  const featuredProject = activeProjects[0] ?? projects[0];
  const projectHealthLabel = featuredProject?.healthStatus === 'At Risk'
    ? 'At risk'
    : featuredProject?.healthStatus === 'Needs Review'
      ? 'Needs review'
      : 'On track';
  const outstandingInvoices = invoices.filter((invoice) => invoice.status !== 'Paid');
  const openTickets = supportTickets.filter((ticket) => ticket.status !== 'Resolved');
  const pendingApprovals = projects.filter((project) => project.status === 'Review');
  const milestones = featuredProject?.milestones ?? [];
  const completedMilestones = milestones.filter((milestone) => milestone.completed).length;
  const milestoneProgress = milestones.length ? Math.round((completedMilestones / milestones.length) * 100) : 0;
  const budgetUtilization = featuredProject?.budget
    ? Math.min(100, Math.round((featuredProject.spent / featuredProject.budget) * 100))
    : 0;
  const upcomingMilestones = projects
    .filter((project) => project.status !== 'Completed')
    .flatMap((project) => project.milestones.filter((milestone) => !milestone.completed).map((milestone) => ({ project, milestone })))
    .slice(0, 5);
  const recentActivities = projects
    .flatMap((project) => project.recentUpdates.map((update) => ({ ...update, project: project.name })))
    .sort((first, second) => second.date.localeCompare(first.date))
    .slice(0, 5);
  const searchResults = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    if (!query) return [];
    return [
      ...projects.filter((project) => `${project.name} ${project.description} budget ${project.budget} spent ${project.spent}`.toLowerCase().includes(query)).map((project) => ({
        title: project.name,
        type: 'Project',
        route: 'client-portal-projects',
      })),
      ...invoices.filter((invoice) => `${invoice.id} ${invoice.project}`.toLowerCase().includes(query)).map((invoice) => ({
        title: `${invoice.id} · ${invoice.project}`,
        type: 'Invoice',
        route: 'client-portal-invoices',
      })),
      ...supportTickets.filter((ticket) => `${ticket.subject} ${ticket.id}`.toLowerCase().includes(query)).map((ticket) => ({
        title: ticket.subject,
        type: 'Support ticket',
        route: 'client-portal-tickets',
      })),
    ].slice(0, 6);
  }, [invoices, projects, searchText, supportTickets]);

  const handleLogout = () => {
    onLogout();
    onNavigate('home');
  };

  const navigate = (page: string) => {
    setMobileNavOpen(false);
    onNavigate(page);
  };

  const Sidebar = ({ mobile = false }: { mobile?: boolean }) => (
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 px-4">
        <div className="flex min-w-0 items-center gap-2">
          <BrandLogo compact />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold leading-4 text-slate-900">Rudrants</p>
            <p className="text-[11px] leading-4 text-slate-500">Client Portal</p>
          </div>
        </div>
        {mobile && <Button variant="ghost" size="icon" aria-label="Close navigation" onClick={() => setMobileNavOpen(false)}><X className="h-4 w-4" /></Button>}
      </div>
      <p className="px-5 pb-2 pt-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Workspace navigation</p>
      <nav aria-label="Client workspace" className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
        {navigationItems.map((item, index) => {
          const Icon = item.icon;
          const active = index === 0;
          return (
            <button
              key={item.page}
              type="button"
              onClick={() => navigate(item.page)}
              aria-current={active ? 'page' : undefined}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                active ? 'bg-sky-50 font-semibold text-sky-800' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-sky-700' : 'text-slate-400'}`} />
              <span className="truncate">{item.title}</span>
              {item.title === 'Projects' && <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-600">{activeProjects.length}</span>}
            </button>
          );
        })}
      </nav>
      <div className="border-t border-slate-200 p-3">
        <div className="mb-2 flex items-center gap-2 rounded-lg px-2 py-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-700 text-xs font-semibold text-white">AC</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-slate-800">Acme Corporation</p>
            <p className="truncate text-[11px] text-slate-500">Client account</p>
          </div>
        </div>
        <Button variant="ghost" className="w-full justify-start text-slate-500 hover:text-red-700" onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" /> Sign out
        </Button>
      </div>
    </div>
  );

  const metricCards = [
    {
      label: 'Overall progress',
      value: `${featuredProject?.progress ?? 0}%`,
      note: projectHealthLabel,
      icon: ArrowUpRight,
      color: 'text-sky-700',
      badge: projectHealthLabel,
      progress: featuredProject?.progress ?? 0,
      progressClass: '[&>div]:bg-sky-700',
    },
    {
      label: 'Project budget',
      value: formatCurrency(featuredProject?.budget ?? 0),
      note: `${formatCurrency(Math.max(0, (featuredProject?.budget ?? 0) - (featuredProject?.spent ?? 0)))} remaining`,
      icon: DollarSign,
      color: 'text-emerald-600',
      badge: budgetUtilization > 90 ? 'Near limit' : 'Within budget',
      progress: budgetUtilization,
      progressClass: '[&>div]:bg-emerald-600',
    },
    {
      label: 'Forecast completion',
      value: featuredProject ? formatDate(featuredProject.endDate) : 'Not scheduled',
      note: `${milestones.length - completedMilestones} milestones remaining`,
      icon: Clock3,
      color: 'text-violet-600',
      badge: projectHealthLabel,
      progress: milestoneProgress,
      progressClass: '[&>div]:bg-violet-600',
    },
    {
      label: 'Open actions',
      value: `${pendingApprovals.length + outstandingInvoices.length + openTickets.length}`,
      note: `${pendingApprovals.length} approvals · ${openTickets.length} support`,
      icon: ShieldCheck,
      color: 'text-amber-600',
      badge: pendingApprovals.length ? 'Needs attention' : 'Clear',
      progress: Math.min(100, (pendingApprovals.length + openTickets.length) * 12),
      progressClass: '[&>div]:bg-amber-600',
    },
  ];

  const currentProjectName = featuredProject?.name ?? 'Your project workspace';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <div className="flex min-h-screen">
        <aside className="fixed inset-y-0 left-0 z-30 hidden w-56 border-r border-slate-200 lg:block">
          <Sidebar />
        </aside>

        {mobileNavOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button className="absolute inset-0 bg-slate-950/40" aria-label="Close navigation overlay" onClick={() => setMobileNavOpen(false)} />
            <aside className="absolute inset-y-0 left-0 w-72 max-w-[85vw] shadow-2xl"><Sidebar mobile /></aside>
          </div>
        )}

        <div className="min-w-0 flex-1 lg:pl-56">
          <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/95 px-3 backdrop-blur sm:px-5 lg:px-7">
            <Button className="lg:hidden" variant="ghost" size="icon" aria-label="Open navigation" onClick={() => setMobileNavOpen(true)}>
              <Menu className="h-5 w-5" />
            </Button>
            <div className="relative hidden max-w-xl flex-1 md:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder="Search projects, invoices, support..."
                aria-label="Search projects, invoices, and support tickets"
                className="h-9 border-slate-200 bg-slate-50 pl-9 text-sm"
              />
              {searchText.trim() && (
                <div className="absolute left-0 right-0 top-11 z-40 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
                  {searchResults.length ? searchResults.map((result) => (
                    <button key={`${result.type}-${result.title}`} type="button" onClick={() => { setSearchText(''); navigate(result.route); }} className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-slate-50">
                      <span className="truncate text-sm text-slate-800">{result.title}</span><span className="shrink-0 text-xs text-slate-500">{result.type}</span>
                    </button>
                  )) : <p className="px-4 py-3 text-sm text-slate-500">No matching projects, invoices, or support tickets.</p>}
                </div>
              )}
            </div>
            <div className="ml-auto flex items-center gap-1 sm:gap-2">
              <DemoNotificationCenter portal="client" />
              <DemoPreferencesButton portal="client" trigger={<Button variant="ghost" size="icon" aria-label="Portal settings"><Settings className="h-4 w-4" /></Button>} />
              <DemoResetButton />
              <Button variant="ghost" className="hidden gap-2 px-2 sm:inline-flex" aria-label="Client account menu">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-700 text-xs font-semibold text-white">AC</span>
                <span className="hidden text-xs text-slate-600 xl:inline">Acme Corporation</span>
              </Button>
            </div>
          </header>

          <main className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
            <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-700 text-white shadow-md shadow-sky-900/15"><Building2 className="h-5 w-5" /></span>
                <div className="min-w-0">
                  <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Client Portal</h1>
                  <p className="truncate text-sm text-slate-500">{currentProjectName}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="hidden rounded-lg bg-blue-50 px-3 py-2 text-xs sm:block">
                  <span className="text-slate-500">Project health</span>
                  <span className={`ml-2 font-semibold ${featuredProject?.healthStatus === 'At Risk' || featuredProject?.healthStatus === 'Needs Review' ? 'text-amber-700' : 'text-emerald-700'}`}>
                    {featuredProject?.healthStatus === 'At Risk' ? 'At risk' : featuredProject?.healthStatus === 'Needs Review' ? 'Needs review' : 'Good'}
                  </span>
                </div>
                <Button variant="outline" size="sm" onClick={() => window.location.reload()}>
                  <RefreshCw className="mr-2 h-4 w-4" /> Refresh
                </Button>
              </div>
            </div>

            <Tabs defaultValue="overview" className="space-y-5">
              <TabsList className="flex h-auto w-full justify-start gap-1 overflow-x-auto rounded-none border-b border-slate-200 bg-transparent p-0">
                <TabsTrigger value="overview" className="gap-2 rounded-none border-b-2 border-transparent px-3 py-3 data-[state=active]:border-sky-700 data-[state=active]:bg-transparent data-[state=active]:text-sky-800"><Home className="h-4 w-4" />Overview</TabsTrigger>
                <TabsTrigger value="milestones" className="gap-2 rounded-none border-b-2 border-transparent px-3 py-3 data-[state=active]:border-sky-700 data-[state=active]:bg-transparent data-[state=active]:text-sky-800"><CheckCircle2 className="h-4 w-4" />Milestones</TabsTrigger>
                <TabsTrigger value="approvals" className="gap-2 rounded-none border-b-2 border-transparent px-3 py-3 data-[state=active]:border-sky-700 data-[state=active]:bg-transparent data-[state=active]:text-sky-800"><ShieldCheck className="h-4 w-4" />Approvals{pendingApprovals.length > 0 && <span className="rounded-full bg-red-500 px-1.5 text-[10px] text-white">{pendingApprovals.length}</span>}</TabsTrigger>
                <TabsTrigger value="gallery" className="gap-2 rounded-none border-b-2 border-transparent px-3 py-3 data-[state=active]:border-sky-700 data-[state=active]:bg-transparent data-[state=active]:text-sky-800"><Image className="h-4 w-4" />Progress Gallery</TabsTrigger>
                <TabsTrigger value="reports" className="gap-2 rounded-none border-b-2 border-transparent px-3 py-3 data-[state=active]:border-sky-700 data-[state=active]:bg-transparent data-[state=active]:text-sky-800"><BarChart3 className="h-4 w-4" />Reports</TabsTrigger>
                <TabsTrigger value="meetings" className="gap-2 rounded-none border-b-2 border-transparent px-3 py-3 data-[state=active]:border-sky-700 data-[state=active]:bg-transparent data-[state=active]:text-sky-800"><Calendar className="h-4 w-4" />Meetings</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
                  {metricCards.map((metric) => {
                    const Icon = metric.icon;
                    return (
                      <section key={metric.label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                        <div className="mb-4 flex items-center justify-between">
                          <Icon className={`h-5 w-5 ${metric.color}`} />
                          <Badge variant="outline" className="border-slate-200 bg-slate-50 text-[10px] font-medium text-slate-600">{metric.badge}</Badge>
                        </div>
                        <p className="text-2xl font-semibold tracking-tight text-slate-900">{metric.value}</p>
                        <p className="mt-1 text-xs text-slate-500">{metric.label}</p>
                        <p className="mt-2 text-xs text-slate-600">{metric.note}</p>
                        <Progress value={metric.progress} className={`mt-3 h-1.5 bg-slate-100 ${metric.progressClass}`} />
                      </section>
                    );
                  })}
                </div>

                <div className="grid gap-4 xl:grid-cols-3">
                  <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="mb-4 flex items-center justify-between"><h2 className="font-semibold text-slate-900">Quality & reviews</h2><ArrowUpRight className="h-4 w-4 text-emerald-600" /></div>
                    <MetricLine label="Milestones completed" value={`${completedMilestones} / ${milestones.length}`} percent={milestoneProgress} color="bg-emerald-600" />
                    <div className="mt-4 flex justify-between text-sm"><span className="text-slate-500">Pending approvals</span><strong className="text-slate-800">{pendingApprovals.length}</strong></div>
                    <div className="mt-3 flex justify-between text-sm"><span className="text-slate-500">Open support issues</span><strong className="text-slate-800">{openTickets.length}</strong></div>
                  </section>
                  <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="mb-4 flex items-center justify-between"><h2 className="font-semibold text-slate-900">Budget</h2><DollarSign className="h-4 w-4 text-emerald-600" /></div>
                    <MetricLine label="Project spend" value={`${formatCurrency(featuredProject?.spent ?? 0)} / ${formatCurrency(featuredProject?.budget ?? 0)}`} percent={budgetUtilization} color="bg-emerald-600" />
                    <div className="mt-4 flex justify-between text-sm"><span className="text-slate-500">Remaining budget</span><strong className="text-slate-800">{formatCurrency(Math.max(0, (featuredProject?.budget ?? 0) - (featuredProject?.spent ?? 0)))}</strong></div>
                    <p className="mt-3 text-xs leading-5 text-slate-500">Sample project budget values only; see your signed agreement for authoritative costs.</p>
                  </section>
                  <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="mb-4 flex items-center justify-between"><h2 className="font-semibold text-slate-900">Delivery</h2><CheckCircle2 className="h-4 w-4 text-sky-700" /></div>
                    <MetricLine label="Milestones complete" value={`${completedMilestones} / ${milestones.length}`} percent={milestoneProgress} color="bg-sky-700" />
                    <div className="mt-4 flex justify-between text-sm"><span className="text-slate-500">Project team</span><strong className="text-slate-800">{featuredProject?.team ?? 0} members</strong></div>
                    <div className="mt-3 flex justify-between text-sm"><span className="text-slate-500">Project manager</span><strong className="text-slate-800">{featuredProject?.projectManager ?? 'Unassigned'}</strong></div>
                  </section>
                </div>

                <div className="grid gap-4 xl:grid-cols-[1.2fr_1fr]">
                  <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="mb-4 flex items-center justify-between"><h2 className="font-semibold text-slate-900">Recent activity</h2><Button variant="link" className="h-auto p-0 text-sky-700" onClick={() => navigate('client-portal-projects')}>View projects <ArrowRight className="ml-1 h-3.5 w-3.5" /></Button></div>
                    <div className="space-y-4">
                      {recentActivities.map((activity, index) => (
                        <div key={`${activity.date}-${index}`} className={`flex gap-3 border-l-2 pl-4 ${index === 0 ? 'border-sky-600' : 'border-slate-200'}`}>
                          <div className="min-w-0 flex-1"><p className="text-sm font-medium text-slate-800">{activity.update}</p><p className="mt-1 text-xs text-slate-500">{activity.project}</p></div>
                          <time className="shrink-0 text-[11px] text-slate-500">{formatDate(activity.date)}</time>
                        </div>
                      ))}
                      {recentActivities.length === 0 && <p className="text-sm text-slate-500">Project updates will appear here.</p>}
                    </div>
                  </section>
                  <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="mb-4 flex items-center justify-between"><h2 className="font-semibold text-slate-900">Upcoming milestones</h2><Button variant="link" className="h-auto p-0 text-sky-700" onClick={() => navigate('client-portal-projects')}>View all <ArrowRight className="ml-1 h-3.5 w-3.5" /></Button></div>
                    <div className="space-y-3">
                      {upcomingMilestones.slice(0, 4).map(({ project, milestone }, index) => (
                        <div key={`${project.id}-${milestone.name}`} className="rounded-lg border border-slate-200 p-3">
                          <div className="flex items-start justify-between gap-3"><div><p className="text-sm font-medium text-slate-800">{milestone.name}</p><p className="mt-1 text-xs text-slate-500">{project.name}</p></div><span className={`mt-1 h-2.5 w-2.5 rounded-full ${index === 0 ? 'bg-emerald-500' : 'bg-amber-400'}`} /></div>
                          <p className="mt-2 text-[11px] text-slate-500">Project target: {formatDate(project.endDate)}</p>
                        </div>
                      ))}
                      {upcomingMilestones.length === 0 && <p className="text-sm text-slate-500">No upcoming milestones.</p>}
                    </div>
                  </section>
                </div>
              </TabsContent>

              <TabsContent value="milestones" className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <SectionHeading title="Milestones" description={`Delivery checkpoints for ${currentProjectName}.`} />
                <div className="mt-5 space-y-3">{milestones.map((milestone) => (
                  <div key={milestone.name} className="flex items-center gap-3 rounded-lg border border-slate-200 p-4">
                    {milestone.completed ? <CheckCircle2 className="h-5 w-5 text-emerald-600" /> : <Clock3 className="h-5 w-5 text-amber-500" />}
                    <div className="min-w-0 flex-1"><p className="font-medium text-slate-800">{milestone.name}</p><p className="mt-1 text-xs text-slate-500">{milestone.completed ? 'Completed' : 'In progress'} · {currentProjectName}</p></div>
                    <Badge variant={milestone.completed ? 'default' : 'secondary'}>{milestone.reviewStatus ?? (milestone.completed ? 'Complete' : 'Upcoming')}</Badge>
                  </div>
                ))}</div>
                <Button className="mt-5" onClick={() => navigate('client-portal-projects')}>Open project workspace <ArrowRight className="ml-2 h-4 w-4" /></Button>
              </TabsContent>

              <TabsContent value="approvals" className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <SectionHeading title="Pending approvals" description="Review deliverables and project changes awaiting your feedback." />
                <div className="mt-5 space-y-3">
                  {pendingApprovals.map((project) => (
                    <div key={project.id} className="flex flex-col gap-3 rounded-lg border border-amber-200 bg-amber-50/50 p-4 sm:flex-row sm:items-center sm:justify-between">
                      <div><p className="font-semibold text-slate-800">{project.name}</p><p className="mt-1 text-sm text-slate-600">{project.milestones.find((milestone) => !milestone.completed)?.name ?? 'Project review'} · {project.projectManager}</p></div>
                      <Button onClick={() => navigate('client-portal-projects')}>Review deliverable</Button>
                    </div>
                  ))}
                  {pendingApprovals.length === 0 && <p className="rounded-lg bg-slate-50 p-5 text-sm text-slate-500">No approvals are waiting for you.</p>}
                </div>
              </TabsContent>

              <TabsContent value="gallery" className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <SectionHeading title="Project progress gallery" description="A visual overview of active project health and delivery progress." />
                <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {activeProjects.map((project) => (
                    <button key={project.id} type="button" onClick={() => navigate('client-portal-projects')} className="rounded-xl border border-slate-200 p-4 text-left transition hover:border-sky-300 hover:shadow-sm">
                      <div className="mb-5 flex h-24 items-center justify-center rounded-lg bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100"><FolderOpen className="h-9 w-9 text-sky-700" /></div>
                      <div className="flex items-start justify-between gap-2"><h3 className="font-semibold text-slate-800">{project.name}</h3><Badge variant="outline">{project.healthStatus ?? project.status}</Badge></div>
                      <Progress value={project.progress} className="mt-4 h-2 [&>div]:bg-sky-700" />
                      <div className="mt-2 flex justify-between text-xs text-slate-500"><span>{project.progress}% complete</span><span>Target {formatDate(project.endDate)}</span></div>
                    </button>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="reports" className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <SectionHeading title="Reports & analytics" description="Export a browser-local snapshot of project progress, budget, invoices, and support." />
                <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <SummaryTile label="Active projects" value={`${activeProjects.length}`} />
                  <SummaryTile label="Portfolio budget" value={formatCurrency(projects.reduce((sum, project) => sum + project.budget, 0))} />
                  <SummaryTile label="Outstanding invoices" value={`${outstandingInvoices.length}`} />
                  <SummaryTile label="Open support tickets" value={`${openTickets.length}`} />
                </div>
                <Button className="mt-5" onClick={() => downloadDemoCsv('rudrants-client-portfolio-summary.csv', ['Project', 'Status', 'Progress', 'Budget', 'Spent', 'Target date'], projects.map((project) => [project.name, project.status, `${project.progress}%`, project.budget, project.spent, project.endDate]))}>
                  <BarChart3 className="mr-2 h-4 w-4" /> Download sample report
                </Button>
              </TabsContent>

              <TabsContent value="meetings" className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <SectionHeading title="Meetings & collaboration" description="Coordinate project discussions and review notes with your account team." />
                <div className="mt-5 rounded-xl bg-sky-50 p-5">
                  <div className="flex items-start gap-3"><Calendar className="mt-0.5 h-5 w-5 text-sky-700" /><div><p className="font-medium text-slate-900">Request a project meeting</p><p className="mt-1 text-sm leading-6 text-slate-600">Meeting requests are saved locally for this frontend demo. No calendar invitation is sent.</p></div></div>
                  <Button className="mt-4" onClick={() => navigate('client-portal-messages')}>Open messages & meeting requests <ArrowRight className="ml-2 h-4 w-4" /></Button>
                </div>
              </TabsContent>
            </Tabs>
          </main>
        </div>
      </div>

      <Button className="fixed bottom-5 right-5 z-20 rounded-full bg-blue-700 px-5 shadow-lg hover:bg-blue-800" onClick={() => navigate('client-portal-messages')}>
        <MessageSquare className="mr-2 h-4 w-4" /> Provide feedback
      </Button>
    </div>
  );
}

function MetricLine({ label, value, percent, color }: { label: string; value: string; percent: number; color: string }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3 text-xs"><span className="text-slate-500">{label}</span><strong className="text-slate-800">{value}</strong></div>
      <div className="h-1.5 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${color}`} style={{ width: `${Math.min(100, Math.max(0, percent))}%` }} /></div>
    </div>
  );
}

function SectionHeading({ title, description }: { title: string; description: string }) {
  return <div><h2 className="text-lg font-semibold text-slate-900">{title}</h2><p className="mt-1 text-sm text-slate-500">{description}</p></div>;
}

function SummaryTile({ label, value }: { label: string; value: string }) {
  return <div className="rounded-xl border border-slate-200 bg-slate-50 p-4"><p className="text-xs text-slate-500">{label}</p><p className="mt-2 text-xl font-semibold text-slate-900">{value}</p></div>;
}
