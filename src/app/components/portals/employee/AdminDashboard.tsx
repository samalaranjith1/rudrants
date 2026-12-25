import { 
  Users, UserPlus, Calendar, Clock, DollarSign, TrendingUp,
  Settings, LogOut, FileText, Award, AlertCircle, CheckCircle
} from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { BrandLogo } from '../../BrandLogo';
import { toast } from 'sonner@2.0.3';
import { usePortalCollection } from '../../../hooks/usePortalCollection';
import { employeeApprovalSeed, type EmployeeApproval } from '../../../services/mocks/employeeSeedData';
import { DemoResetButton } from '../DemoResetButton';
import { DemoPreferencesButton } from '../DemoPreferencesButton';

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function AdminDashboard({ onNavigate, onLogout }: AdminDashboardProps) {
  const stats = [
    { label: 'Total Employees', value: '247', icon: Users, change: '+12', color: 'text-blue-600' },
    { label: 'Active Projects', value: '34', icon: FileText, change: '+5', color: 'text-green-600' },
    { label: 'Pending Approvals', value: '18', icon: AlertCircle, change: '-3', color: 'text-orange-600' },
    { label: 'Monthly Payroll', value: '$1.2M', icon: DollarSign, change: '+8%', color: 'text-purple-600' },
  ];

  const { records: approvalRecords, updateRecords: updateApprovals } = usePortalCollection<EmployeeApproval>('employee', 'team-approvals', employeeApprovalSeed);
  const pendingApprovals = approvalRecords.filter((approval) => approval.status === 'Pending');

  const recentActivities = [
    { action: 'New employee onboarded', user: 'Jessica Smith', time: '2 hours ago' },
    { action: 'Performance review completed', user: 'John Doe', time: '4 hours ago' },
    { action: 'Department meeting scheduled', user: 'Sarah Johnson', time: '1 day ago' },
    { action: 'Training program launched', user: 'Admin', time: '2 days ago' },
  ];

  const departmentStats = [
    { name: 'Engineering', employees: 89, utilization: 92 },
    { name: 'Sales', employees: 45, utilization: 88 },
    { name: 'Marketing', employees: 32, utilization: 85 },
    { name: 'Operations', employees: 54, utilization: 90 },
    { name: 'HR', employees: 15, utilization: 87 },
    { name: 'Finance', employees: 12, utilization: 94 },
  ];

  const handleLogout = () => {
    onLogout();
    onNavigate('home');
  };

  const handleApproval = async (id: string, decision: 'Approved' | 'Declined') => {
    const saved = await updateApprovals((current) => current.map((approval) => (
      approval.id === id ? { ...approval, status: decision } : approval
    )));
    if (saved) toast.success(`Request ${decision.toLowerCase()} and saved in this browser.`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="bg-white border border-gray-200 px-2 py-1 rounded mr-4">
                <BrandLogo compact showName />
              </div>
              <h1>Admin Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button 
                variant="outline"
                onClick={() => onNavigate('employee-portal-dashboard')}
              >
                Employee View
              </Button>
              <DemoResetButton />
              <DemoPreferencesButton portal="employee" trigger={
                <Button variant="ghost" size="icon" aria-label="Admin settings">
                  <Settings className="h-5 w-5" />
                </Button>
              } />
              <Button variant="ghost" onClick={handleLogout}>
                <LogOut className="h-5 w-5 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Icon className={`h-8 w-8 ${stat.color}`} />
                    <Badge variant="secondary">{stat.change}</Badge>
                  </div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                  <p className="mt-1">{stat.value}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Admin Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              <Button
                onClick={() => onNavigate('admin-employees')}
                variant="outline"
                className="h-20 flex flex-col items-center justify-center"
              >
                <Users className="h-6 w-6 mb-2 text-blue-600" />
                <span className="text-sm">Employees</span>
              </Button>
              <Button
                onClick={() => onNavigate('admin-recruitment')}
                variant="outline"
                className="h-20 flex flex-col items-center justify-center"
              >
                <UserPlus className="h-6 w-6 mb-2 text-green-600" />
                <span className="text-sm">Recruitment</span>
              </Button>
              <Button
                onClick={() => onNavigate('admin-attendance')}
                variant="outline"
                className="h-20 flex flex-col items-center justify-center"
              >
                <Clock className="h-6 w-6 mb-2 text-orange-600" />
                <span className="text-sm">Attendance</span>
              </Button>
              <Button
                onClick={() => onNavigate('admin-payroll')}
                variant="outline"
                className="h-20 flex flex-col items-center justify-center"
              >
                <DollarSign className="h-6 w-6 mb-2 text-purple-600" />
                <span className="text-sm">Payroll</span>
              </Button>
              <Button
                onClick={() => onNavigate('admin-performance')}
                variant="outline"
                className="h-20 flex flex-col items-center justify-center"
              >
                <Award className="h-6 w-6 mb-2 text-yellow-600" />
                <span className="text-sm">Performance</span>
              </Button>
              <Button
                onClick={() => onNavigate('admin-reports')}
                variant="outline"
                className="h-20 flex flex-col items-center justify-center"
              >
                <TrendingUp className="h-6 w-6 mb-2 text-indigo-600" />
                <span className="text-sm">Reports</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Pending Approvals */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Pending Approvals</CardTitle>
                <Badge variant="destructive">{pendingApprovals.length}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {pendingApprovals.map((approval) => (
                  <div key={approval.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                <p>{approval.name}</p>
                <p className="text-sm text-gray-600">{approval.request}</p>
                    </div>
                    <div className="flex gap-2">
                <Button size="sm" variant="outline" className="text-green-600" aria-label={`Approve ${approval.name} request`} onClick={() => handleApproval(approval.id, 'Approved')}>
                        <CheckCircle className="h-4 w-4" />
                      </Button>
                <Button size="sm" variant="outline" className="text-red-600" aria-label={`Reject ${approval.name} request`} onClick={() => handleApproval(approval.id, 'Declined')}>
                        <AlertCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4" onClick={() => onNavigate('employee-approvals')}>
                View All Approvals
              </Button>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3" />
                    <div className="flex-1">
                      <p>{activity.action}</p>
                      <p className="text-sm text-gray-600">{activity.user} · {activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Department Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Department Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {departmentStats.map((dept, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <h4 className="mb-3">{dept.name}</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Employees</span>
                      <span>{dept.employees}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Utilization</span>
                      <span className="text-green-600">{dept.utilization}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
