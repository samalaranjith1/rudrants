import { useState } from 'react';
import { 
  Calendar, Clock, FileText, DollarSign, Award, TrendingUp,
  Settings, LogOut, Users, Briefcase, MessageSquare, Search,
  ChevronDown, User, Menu
} from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { Avatar, AvatarFallback } from '../../ui/avatar';
import { Input } from '../../ui/input';
import { EmployeeSidebar } from './EmployeeSidebar';
import { Progress } from '../../ui/progress';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../../ui/dropdown-menu';
import { DemoNotificationCenter } from '../DemoNotificationCenter';
import { DemoPreferencesButton } from '../DemoPreferencesButton';

interface EmployeeDashboardProps {
  onNavigate: (page: string) => void;
  onLogout: () => void;
  userRole: 'employee' | 'manager' | 'admin';
}

export function EmployeeDashboard({ onNavigate, onLogout, userRole }: EmployeeDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const quickStats = [
    { label: 'Hours This Week', value: '38.5', icon: Clock, color: 'bg-blue-500', progress: 96 },
    { label: 'Leave Balance', value: '12 days', icon: Calendar, color: 'bg-green-500', progress: 60 },
    { label: 'Pending Tasks', value: '4', icon: FileText, color: 'bg-orange-500', progress: null },
    {
      label: userRole === 'employee' ? "Today's Status" : 'Pending Approvals',
      value: userRole === 'employee' ? 'Present' : '3',
      icon: userRole === 'employee' ? Calendar : Award,
      color: userRole === 'employee' ? 'bg-green-500' : 'bg-purple-500',
      progress: null,
    },
  ];

  const recentActivities = [
    { action: 'Timesheet Approved for Week 51', time: '2 hours ago', type: 'success', icon: Clock },
    { action: 'New Training: Cybersecurity Basics', time: '5 hours ago', type: 'info', icon: Award },
    { action: 'Leave Request Pending Approval', time: '1 day ago', type: 'warning', icon: Calendar },
    { action: 'Performance Review Due - Dec 20', time: '2 days ago', type: 'alert', icon: TrendingUp },
    { action: 'Payslip Available for November', time: '3 days ago', type: 'success', icon: DollarSign },
  ];

  const upcomingTasks = [
    { title: 'Submit Timesheet - Week 52', date: 'Due: Today', priority: 'high' },
    { title: 'Complete Security Training', date: 'Due: Tomorrow', priority: 'medium' },
    { title: 'Update Goals for Q1 2027', date: 'Due: Jan 5, 2027', priority: 'low' },
  ];

  const quickLinks = [
    { title: 'Apply Leave', icon: Calendar, page: 'employee-leave', color: 'text-green-600' },
    { title: 'Timesheet', icon: Clock, page: 'employee-timesheet', color: 'text-blue-600' },
    { title: 'Payslips', icon: DollarSign, page: 'employee-payroll', color: 'text-purple-600' },
    { title: 'IT Support', icon: MessageSquare, page: 'employee-it-support', color: 'text-orange-600' },
    { title: 'Learning', icon: Award, page: 'employee-trainings', color: 'text-indigo-600' },
    { title: 'My Tasks', icon: Briefcase, page: 'employee-tasks', color: 'text-pink-600' },
  ];

  const handleLogout = () => {
    onLogout();
    onNavigate('home');
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
      {/* Sidebar */}
      <EmployeeSidebar onNavigate={onNavigate} currentPage="employee-portal-dashboard" userRole={userRole} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-md sticky top-0 z-30 text-slate-900">
          <div className="px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <h1 className="text-xl text-slate-900">Employee Self Service</h1>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-500" />
                <Input
                  type="search"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  aria-label="Search employee portal links"
                  className="pl-10 w-64 bg-white border-slate-300 text-slate-900 placeholder:text-slate-500 focus:border-blue-500"
                />
              </div>

              {/* Notifications */}
              <DemoNotificationCenter portal="employee" />

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="gap-2 text-slate-900 hover:bg-slate-100">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white">JD</AvatarFallback>
                    </Avatar>
                    <div className="hidden md:block text-left">
                      <div className="text-sm">John Doe</div>
                      <div className="text-xs text-blue-200">EMP-12345</div>
                    </div>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 bg-white border-slate-200 text-slate-900 shadow-lg">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-slate-200" />
                  <DropdownMenuItem onClick={() => onNavigate('employee-profile')} className="hover:bg-slate-100 focus:bg-slate-100">
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </DropdownMenuItem>
                  <DemoPreferencesButton portal="employee" trigger={
                    <DropdownMenuItem className="hover:bg-slate-100 focus:bg-slate-100">
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </DropdownMenuItem>
                  } />
                  <DropdownMenuSeparator className="bg-slate-200" />
                  <DropdownMenuItem onClick={handleLogout} className="hover:bg-slate-100 focus:bg-slate-100">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="flex-1 overflow-auto">
          <div className="p-6 max-w-7xl mx-auto">
            {/* Welcome Section */}
            <div className="mb-8">
              <h2 className="mb-2 text-white">Welcome back, John Doe!</h2>
              <p className="text-blue-200">Here's what's happening with your work today.</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {quickStats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Card key={index} className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border-white/20 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 hover:scale-105">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <p className="text-sm text-blue-200 mb-1">{stat.label}</p>
                          <p className="text-2xl text-white">{stat.value}</p>
                        </div>
                        <div className={`${stat.color} p-3 rounded-xl shadow-lg`}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                      </div>
                      {stat.progress !== null && (
                        <Progress value={stat.progress} className="h-1.5 bg-white/10" />
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Main Grid */}
            <div className="grid lg:grid-cols-3 gap-6 mb-8">
              {/* Quick Links */}
              <Card className="lg:col-span-2 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">Quick Links</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {quickLinks
                      .filter((link) => link.title.toLowerCase().includes(searchQuery.trim().toLowerCase()))
                      .map((link, index) => {
                      const Icon = link.icon;
                      return (
                        <Button
                          key={index}
                          onClick={() => onNavigate(link.page)}
                          variant="outline"
                          className="h-28 flex flex-col items-center justify-center gap-3 bg-white/5 border-white/20 hover:bg-white/20 hover:border-white/40 backdrop-blur-xl transition-all duration-300 hover:scale-105"
                        >
                          <Icon className={`h-8 w-8 ${link.color}`} />
                          <span className="text-sm text-white">{link.title}</span>
                        </Button>
                      );
                    })}
                    {quickLinks.every((link) => !link.title.toLowerCase().includes(searchQuery.trim().toLowerCase())) && (
                      <p className="col-span-full py-4 text-center text-sm text-blue-200">No matching portal links.</p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Upcoming Tasks */}
              <Card className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">To Do</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {upcomingTasks.map((task, index) => (
                      <div key={index} className="p-3 bg-white/10 backdrop-blur-xl rounded-lg border-l-4 border-l-blue-400 hover:bg-white/20 transition-all duration-200">
                        <p className="text-sm mb-1 text-white">{task.title}</p>
                        <div className="flex items-center justify-between">
                          <p className="text-xs text-blue-200">{task.date}</p>
                          <Badge variant={
                            task.priority === 'high' ? 'destructive' :
                            task.priority === 'medium' ? 'default' :
                            'secondary'
                          } className="text-xs">
                            {task.priority}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => {
                    const Icon = activity.icon;
                    return (
                      <div key={index} className="flex items-start gap-4 p-3 rounded-lg bg-white/5 hover:bg-white/10 backdrop-blur-xl transition-all duration-200">
                        <div className={`p-2 rounded-lg ${
                          activity.type === 'success' ? 'bg-green-500/20 backdrop-blur-xl' :
                          activity.type === 'info' ? 'bg-blue-500/20 backdrop-blur-xl' :
                          activity.type === 'warning' ? 'bg-yellow-500/20 backdrop-blur-xl' :
                          'bg-red-500/20 backdrop-blur-xl'
                        }`}>
                          <Icon className={`h-5 w-5 ${
                            activity.type === 'success' ? 'text-green-400' :
                            activity.type === 'info' ? 'text-blue-400' :
                            activity.type === 'warning' ? 'text-yellow-400' :
                            'text-red-400'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-white">{activity.action}</p>
                          <p className="text-xs text-blue-300 mt-1">{activity.time}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}