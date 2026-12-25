import { useState, type ReactNode } from 'react';
import {
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  DollarSign,
  FileCheck2,
  FileText,
  FolderOpen,
  HelpCircle,
  LogOut,
  Menu,
  MessageSquare,
  RefreshCw,
  Users,
  X,
} from 'lucide-react';
import { BrandLogo } from '../../BrandLogo';
import { Button } from '../../ui/button';

const navigationItems = [
  { title: 'Dashboard', page: 'client-portal-dashboard', icon: Building2 },
  { title: 'Projects', page: 'client-portal-projects', icon: FolderOpen },
  { title: 'Services catalog', page: 'client-portal-services', icon: Briefcase },
  { title: 'Proposals', page: 'client-portal-proposals', icon: FileCheck2 },
  { title: 'Contracts', page: 'client-portal-contracts', icon: FileText },
  { title: 'Documents', page: 'client-portal-documents', icon: FileText },
  { title: 'Change requests', page: 'client-portal-changes', icon: RefreshCw },
  { title: 'Invoices & payments', page: 'client-portal-invoices', icon: DollarSign },
  { title: 'Messages & meetings', page: 'client-portal-messages', icon: MessageSquare },
  { title: 'Support desk', page: 'client-portal-tickets', icon: HelpCircle },
  { title: 'Reports & analytics', page: 'client-portal-reports', icon: BarChart3 },
  { title: 'Company profile', page: 'client-portal-profile', icon: Users },
  { title: 'Help center', page: 'client-portal-help', icon: BookOpen },
];

interface ClientPortalLayoutProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  children: ReactNode;
}

export function ClientPortalLayout({ currentPage, onNavigate, onLogout, children }: ClientPortalLayoutProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const navigate = (page: string) => {
    setMobileNavOpen(false);
    onNavigate(page);
  };

  const sidebar = (mobile = false) => (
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
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const active = item.page === currentPage;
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
        <Button variant="ghost" className="w-full justify-start text-slate-500 hover:text-red-700" onClick={onLogout}>
          <LogOut className="mr-2 h-4 w-4" /> Sign out
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-56 border-r border-slate-200 lg:block">
        {sidebar()}
      </aside>
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button className="absolute inset-0 bg-slate-950/40" aria-label="Close navigation overlay" onClick={() => setMobileNavOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85vw] shadow-2xl">{sidebar(true)}</aside>
        </div>
      )}
      <div className="min-w-0 flex-1 lg:pl-56">
        <div className="sticky top-0 z-20 flex h-11 items-center gap-3 border-b border-slate-200 bg-white px-3 lg:hidden">
          <Button variant="ghost" size="icon" aria-label="Open navigation" onClick={() => setMobileNavOpen(true)}>
            <Menu className="h-5 w-5" />
          </Button>
          <span className="text-xs font-medium text-slate-600">Rudrants Client Portal</span>
        </div>
        {children}
      </div>
    </div>
  );
}
