import { 
  Home, Clock, Calendar, DollarSign, Award, GraduationCap,
  Users, Briefcase, Settings, HelpCircle, FileText, TrendingUp,
  CreditCard, Plane, HeartPulse, Shield, Building2, ChevronRight,
  BarChart3, Bell, User
} from 'lucide-react';
import { Button } from '../../ui/button';
import { ScrollArea } from '../../ui/scroll-area';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../../ui/collapsible';
import { useState } from 'react';

interface EmployeeSidebarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  userRole: 'employee' | 'manager' | 'admin';
}

export function EmployeeSidebar({ onNavigate, currentPage, userRole }: EmployeeSidebarProps) {
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({
    time: false,
    leave: false,
    payroll: false,
    performance: false,
    learning: false,
  });

  const toggleMenu = (menu: string) => {
    setOpenMenus(prev => ({ ...prev, [menu]: !prev[menu] }));
  };

  const isActive = (page: string) => currentPage === page;

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Home',
      icon: Home,
      page: 'employee-portal-dashboard',
      items: [],
    },
    {
      id: 'profile',
      label: 'My Profile',
      icon: User,
      page: 'employee-profile',
      items: [],
    },
    {
      id: 'time',
      label: 'My Time',
      icon: Clock,
      items: [
        { label: 'Timesheet', page: 'employee-timesheet' },
        { label: 'Attendance', page: 'employee-attendance' },
        { label: 'Regularization', page: 'employee-regularization' },
      ],
    },
    {
      id: 'leave',
      label: 'My Leave',
      icon: Calendar,
      items: [
        { label: 'Apply Leave', page: 'employee-leave' },
        { label: 'Leave Balance', page: 'employee-leave-balance' },
        { label: 'Leave History', page: 'employee-leave-history' },
      ],
    },
    {
      id: 'payroll',
      label: 'Compensation',
      icon: DollarSign,
      items: [
        { label: 'Payslips', page: 'employee-payroll' },
        { label: 'Tax Declaration', page: 'employee-tax' },
        { label: 'Investment Proofs', page: 'employee-investment' },
      ],
    },
    {
      id: 'performance',
      label: 'Performance',
      icon: TrendingUp,
      items: [
        { label: 'My Goals', page: 'employee-goals' },
        { label: 'Reviews', page: 'employee-performance' },
        { label: 'Feedback', page: 'employee-feedback' },
      ],
    },
    {
      id: 'learning',
      label: 'Learning & Development',
      icon: GraduationCap,
      items: [
        { label: 'My Trainings', page: 'employee-trainings' },
        { label: 'Course Catalog', page: 'employee-courses' },
        { label: 'Certifications', page: 'employee-certifications' },
      ],
    },
    {
      id: 'tasks',
      label: 'My Tasks',
      icon: Briefcase,
      page: 'employee-tasks',
      items: [],
    },
  ];

  const additionalMenuItems = [
    {
      id: 'travel',
      label: 'Travel & Expense',
      icon: Plane,
      page: 'employee-travel',
      items: [],
    },
    {
      id: 'benefits',
      label: 'Benefits',
      icon: HeartPulse,
      page: 'employee-benefits',
      items: [],
    },
    {
      id: 'itsupport',
      label: 'IT Support',
      icon: HelpCircle,
      page: 'employee-it-support',
      items: [],
    },
    {
      id: 'documents',
      label: 'Documents',
      icon: FileText,
      page: 'employee-documents',
      items: [],
    },
    {
      id: 'directory',
      label: 'Employee Directory',
      icon: Users,
      page: 'employee-directory',
      items: [],
    },
  ];

  const renderMenuItem = (item: any) => {
    if (item.items && item.items.length > 0) {
      const Icon = item.icon;
      return (
        <Collapsible
          key={item.id}
          open={openMenus[item.id]}
          onOpenChange={() => toggleMenu(item.id)}
        >
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              className="w-full justify-between text-blue-100 hover:bg-white/10 hover:text-white backdrop-blur-sm transition-all duration-200"
            >
              <span className="flex items-center">
                <Icon className="h-4 w-4 mr-3" />
                {item.label}
              </span>
              <ChevronRight className={`h-4 w-4 transition-transform ${openMenus[item.id] ? 'rotate-90' : ''}`} />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="ml-4 mt-1 space-y-1">
            {item.items.map((subItem: any) => (
              <Button
                key={subItem.page}
                variant="ghost"
                className={`w-full justify-start text-sm ${
                  isActive(subItem.page) 
                    ? 'bg-gradient-to-r from-blue-500/30 to-indigo-500/30 text-white backdrop-blur-xl border border-blue-400/30' 
                    : 'text-blue-200 hover:bg-white/10 hover:text-white backdrop-blur-sm'
                } transition-all duration-200`}
                onClick={() => onNavigate(subItem.page)}
              >
                {subItem.label}
              </Button>
            ))}
          </CollapsibleContent>
        </Collapsible>
      );
    } else {
      const Icon = item.icon;
      return (
        <Button
          key={item.id}
          variant="ghost"
          className={`w-full justify-start ${
            isActive(item.page) 
              ? 'bg-gradient-to-r from-blue-500/30 to-indigo-500/30 text-white backdrop-blur-xl border border-blue-400/30' 
              : 'text-blue-100 hover:bg-white/10 hover:text-white backdrop-blur-sm'
          } transition-all duration-200`}
          onClick={() => onNavigate(item.page)}
        >
          <Icon className="h-4 w-4 mr-3" />
          {item.label}
        </Button>
      );
    }
  };

  return (
    <div className="w-64 bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900 border-r border-white/10 h-screen flex flex-col shadow-2xl">
      {/* Logo/Brand */}
      <div className="p-4 border-b border-white/10">
        <div className="bg-gradient-to-r from-blue-500/20 to-indigo-500/20 backdrop-blur-xl border border-white/20 text-white px-4 py-3 rounded-xl flex items-center shadow-lg">
          <Building2 className="h-5 w-5 mr-2" />
          <span className="font-semibold">TechVista Portal</span>
        </div>
      </div>

      {/* Main Menu */}
      <ScrollArea className="flex-1">
        <div className="p-3 space-y-1">
          <div className="text-xs text-blue-300/70 px-3 py-2 uppercase tracking-wider font-semibold">Main Menu</div>
          {menuItems.map(renderMenuItem)}

          <div className="text-xs text-blue-300/70 px-3 py-2 mt-4 uppercase tracking-wider font-semibold">Additional Services</div>
          {additionalMenuItems.map(renderMenuItem)}

          {userRole === 'admin' && (
            <>
              <div className="text-xs text-purple-300/70 px-3 py-2 mt-4 uppercase tracking-wider font-semibold">Administration</div>
              <Button
                variant="ghost"
                className={`w-full justify-start ${
                  isActive('employee-portal-admin') 
                    ? 'bg-gradient-to-r from-purple-500/30 to-pink-500/30 text-white backdrop-blur-xl border border-purple-400/30' 
                    : 'text-blue-100 hover:bg-white/10 hover:text-white backdrop-blur-sm'
                } transition-all duration-200`}
                onClick={() => onNavigate('employee-portal-admin')}
              >
                <Settings className="h-4 w-4 mr-3" />
                Admin Dashboard
              </Button>
            </>
          )}

          {userRole === 'manager' && (
            <>
              <div className="text-xs text-blue-300/70 px-3 py-2 mt-4 uppercase tracking-wider font-semibold">Manager Tools</div>
              <Button
                variant="ghost"
                className={`w-full justify-start ${
                  isActive('employee-team') 
                    ? 'bg-gradient-to-r from-blue-500/30 to-indigo-500/30 text-white backdrop-blur-xl border border-blue-400/30' 
                    : 'text-blue-100 hover:bg-white/10 hover:text-white backdrop-blur-sm'
                } transition-all duration-200`}
                onClick={() => onNavigate('employee-team')}
              >
                <Users className="h-4 w-4 mr-3" />
                My Team
              </Button>
              <Button
                variant="ghost"
                className={`w-full justify-start ${
                  isActive('employee-approvals') 
                    ? 'bg-gradient-to-r from-blue-500/30 to-indigo-500/30 text-white backdrop-blur-xl border border-blue-400/30' 
                    : 'text-blue-100 hover:bg-white/10 hover:text-white backdrop-blur-sm'
                } transition-all duration-200`}
                onClick={() => onNavigate('employee-approvals')}
              >
                <FileText className="h-4 w-4 mr-3" />
                Approvals
              </Button>
            </>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}