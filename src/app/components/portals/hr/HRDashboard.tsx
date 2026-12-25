import { useState } from 'react';
import { LogOut, Users, Briefcase, TrendingUp, UserCheck, Clock, DollarSign, Bell, Search, Filter, FileText, Mail, Phone, Calendar, Award, UserPlus, Download, Eye } from 'lucide-react';
import { Button } from '../../ui/button';
import { GlassyCard } from '../../ui/glassy-card';
import { motion } from 'motion/react';
import { Badge } from '../../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { Input } from '../../ui/input';
import { notifyDemoAction } from '../portalDemo';

interface HRDashboardProps {
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function HRDashboard({ onNavigate, onLogout }: HRDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [applicantSearchQuery, setApplicantSearchQuery] = useState('');

  const stats = [
    { label: 'Total Employees', value: '487', icon: Users, color: 'teal' as const, change: '+12' },
    { label: 'Job Openings', value: '23', icon: Briefcase, color: 'orange' as const, change: '+5' },
    { label: 'New Applicants', value: '156', icon: UserPlus, color: 'blue' as const, change: '+28' },
    { label: 'Interviews Today', value: '8', icon: Calendar, color: 'purple' as const, change: '+3' },
  ];

  const employees = [
    {
      id: 'EMP001',
      name: 'Sarah Johnson',
      email: 'sarah.j@rudrants.com',
      phone: '+1 (555) 123-4567',
      department: 'Engineering',
      position: 'Senior Developer',
      joinDate: '2022-03-15',
      status: 'Active',
      statusColor: 'green' as const,
    },
    {
      id: 'EMP002',
      name: 'Michael Chen',
      email: 'michael.c@rudrants.com',
      phone: '+1 (555) 234-5678',
      department: 'Marketing',
      position: 'Marketing Manager',
      joinDate: '2021-08-20',
      status: 'Active',
      statusColor: 'green' as const,
    },
    {
      id: 'EMP003',
      name: 'Emily Rodriguez',
      email: 'emily.r@rudrants.com',
      phone: '+1 (555) 345-6789',
      department: 'Sales',
      position: 'Sales Executive',
      joinDate: '2023-01-10',
      status: 'On Leave',
      statusColor: 'orange' as const,
    },
  ];

  const jobSeekers = [
    {
      name: 'Alex Thompson',
      email: 'alex.t@example.com',
      phone: '+1 (555) 456-7890',
      appliedFor: 'Full Stack Developer',
      experience: '5 years',
      status: 'Interview Scheduled',
      statusColor: 'blue' as const,
      appliedDate: '2024-01-10',
      resumeUrl: '#',
    },
    {
      name: 'Jessica Williams',
      email: 'jessica.w@example.com',
      phone: '+1 (555) 567-8901',
      appliedFor: 'UI/UX Designer',
      experience: '3 years',
      status: 'Under Review',
      statusColor: 'orange' as const,
      appliedDate: '2024-01-12',
      resumeUrl: '#',
    },
    {
      name: 'David Martinez',
      email: 'david.m@example.com',
      phone: '+1 (555) 678-9012',
      appliedFor: 'DevOps Engineer',
      experience: '4 years',
      status: 'Shortlisted',
      statusColor: 'green' as const,
      appliedDate: '2024-01-08',
      resumeUrl: '#',
    },
  ];

  const clients = [
    {
      company: 'Acme Corporation',
      contactPerson: 'John Smith',
      email: 'john@acme.com',
      phone: '+1 (555) 789-0123',
      projectsCount: 3,
      status: 'Active',
      statusColor: 'green' as const,
      contractValue: '$250K',
    },
    {
      company: 'Global Tech Inc',
      contactPerson: 'Lisa Anderson',
      email: 'lisa@globaltech.com',
      phone: '+1 (555) 890-1234',
      projectsCount: 5,
      status: 'Active',
      statusColor: 'green' as const,
      contractValue: '$480K',
    },
  ];

  const investors = [
    {
      name: 'Robert Wilson',
      email: 'robert.w@venture.com',
      phone: '+1 (555) 901-2345',
      firm: 'Venture Capital Partners',
      investmentAmount: '$2.5M',
      investmentDate: '2023-01-15',
      status: 'Active Investor',
      statusColor: 'green' as const,
    },
    {
      name: 'Maria Garcia',
      email: 'maria.g@angelinvest.com',
      phone: '+1 (555) 012-3456',
      firm: 'Angel Investment Group',
      investmentAmount: '$1.2M',
      investmentDate: '2023-06-20',
      status: 'Active Investor',
      statusColor: 'green' as const,
    },
  ];

  const recentActivities = [
    { action: 'New employee onboarded', details: 'Sarah Johnson - Engineering', time: '2 hours ago' },
    { action: 'Interview completed', details: 'Alex Thompson - Full Stack Developer', time: '4 hours ago' },
    { action: 'Leave approved', details: 'Emily Rodriguez - 3 days', time: '6 hours ago' },
    { action: 'New job posting', details: 'Senior Product Manager', time: '1 day ago' },
  ];

  const filteredEmployees = employees.filter((employee) =>
    `${employee.name} ${employee.id} ${employee.department}`.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );
  const filteredJobSeekers = jobSeekers.filter((seeker) =>
    `${seeker.name} ${seeker.appliedFor} ${seeker.status}`.toLowerCase().includes(applicantSearchQuery.trim().toLowerCase()),
  );

  const handleLogout = () => {
    onLogout();
    onNavigate('home');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-cyan-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-700 text-white shadow-lg sticky top-0 z-40 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center gap-3">
              <div className="bg-white/10 backdrop-blur-md p-2 rounded-lg border border-white/20">
                <Users className="h-6 w-6 md:h-8 md:w-8" />
              </div>
              <div>
                <h1 className="text-lg md:text-xl">HR Management</h1>
                <p className="text-xs md:text-sm text-teal-100">Talent & Workforce Portal</p>
              </div>
            </div>
            <div className="flex items-center gap-2 md:gap-4">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Notifications"
                onClick={() => notifyDemoAction('Notifications')}
                className="text-white hover:bg-white/10 relative"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  5
                </span>
              </Button>
              <Button
                onClick={handleLogout}
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 text-sm md:text-base"
                size="sm"
              >
                <LogOut className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <GlassyCard gradient="teal" className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="text-2xl md:text-3xl mb-2 text-gray-800">HR Dashboard</h2>
                <p className="text-gray-600">Manage employees, recruitment, and workforce operations</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 shadow-lg" onClick={() => notifyDemoAction('Employee creation')}>
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add Employee
                </Button>
                <Button variant="outline" className="border-teal-300" onClick={() => notifyDemoAction('HR report export')}>
                  <Download className="h-4 w-4 mr-2" />
                  Export Report
                </Button>
              </div>
            </div>
          </GlassyCard>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <GlassyCard key={index} gradient={stat.color} delay={index * 0.1} className="p-4 md:p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className={`bg-gradient-to-br from-${stat.color}-500 to-${stat.color}-600 p-2 md:p-3 rounded-xl shadow-lg`}>
                    <Icon className="h-5 w-5 md:h-6 md:w-6 text-white" />
                  </div>
                  <Badge className="bg-green-500/20 text-green-700 border-green-300">
                    {stat.change}
                  </Badge>
                </div>
                <div className="text-2xl md:text-3xl text-gray-800 mb-1">{stat.value}</div>
                <div className="text-sm md:text-base text-gray-600">{stat.label}</div>
              </GlassyCard>
            );
          })}
        </div>

        {/* Main Content - Tabbed Interface */}
        <Tabs defaultValue="employees" className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-6">
            <TabsTrigger value="employees">Employees</TabsTrigger>
            <TabsTrigger value="jobseekers">Job Seekers</TabsTrigger>
            <TabsTrigger value="clients">Clients</TabsTrigger>
            <TabsTrigger value="investors">Investors</TabsTrigger>
          </TabsList>

          {/* Employees Tab */}
          <TabsContent value="employees" className="space-y-6">
            <GlassyCard gradient="neutral" className="p-6">
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    placeholder="Search employees by name, ID, or department"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-white/50 border-gray-200"
                  />
                </div>
                <Button variant="outline" className="border-teal-300" onClick={() => notifyDemoAction('Employee filters')}>
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>

              <div className="space-y-4">
                {filteredEmployees.map((employee, index) => (
                  <GlassyCard key={index} gradient="blue" delay={index * 0.1} className="p-5">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="bg-gradient-to-br from-teal-500 to-cyan-600 p-3 rounded-xl shadow-lg flex-shrink-0">
                          <Users className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="text-lg text-gray-800">{employee.name}</h4>
                              <p className="text-sm text-gray-600">{employee.position} • {employee.department}</p>
                            </div>
                            <Badge className={`bg-${employee.statusColor}-500 text-white`}>
                              {employee.status}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600 mt-3">
                            <p className="flex items-center gap-2">
                              <Mail className="h-4 w-4" />
                              {employee.email}
                            </p>
                            <p className="flex items-center gap-2">
                              <Phone className="h-4 w-4" />
                              {employee.phone}
                            </p>
                            <p className="flex items-center gap-2">
                              <Award className="h-4 w-4" />
                              ID: {employee.id}
                            </p>
                            <p className="flex items-center gap-2">
                              <Calendar className="h-4 w-4" />
                              Joined: {employee.joinDate}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="border-teal-300" onClick={() => notifyDemoAction('Employee profile view')}>
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" className="bg-gradient-to-r from-teal-600 to-cyan-600" onClick={() => notifyDemoAction('Employee profile')}>
                          <FileText className="h-4 w-4 mr-1" />
                          Profile
                        </Button>
                      </div>
                    </div>
                  </GlassyCard>
                ))}
                {filteredEmployees.length === 0 && (
                  <p className="rounded-lg border border-dashed border-teal-300 p-6 text-center text-gray-600">
                    No sample employees match this search.
                  </p>
                )}
              </div>
            </GlassyCard>
          </TabsContent>

          {/* Job Seekers Tab */}
          <TabsContent value="jobseekers" className="space-y-6">
            <GlassyCard gradient="neutral" className="p-6">
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    placeholder="Search applicants by name, position, or status"
                    value={applicantSearchQuery}
                    onChange={(event) => setApplicantSearchQuery(event.target.value)}
                    aria-label="Search applicants"
                    className="pl-10 bg-white/50 border-gray-200"
                  />
                </div>
                <Button variant="outline" className="border-orange-300" onClick={() => notifyDemoAction('Applicant filters')}>
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>

              <div className="space-y-4">
                {filteredJobSeekers.map((seeker, index) => (
                  <GlassyCard key={index} gradient="orange" delay={index * 0.1} className="p-5">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="bg-gradient-to-br from-orange-500 to-red-600 p-3 rounded-xl shadow-lg flex-shrink-0">
                          <Briefcase className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="text-lg text-gray-800">{seeker.name}</h4>
                              <p className="text-sm text-gray-600">Applied for: {seeker.appliedFor}</p>
                            </div>
                            <Badge className={`bg-${seeker.statusColor}-500 text-white`}>
                              {seeker.status}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600 mt-3">
                            <p className="flex items-center gap-2">
                              <Mail className="h-4 w-4" />
                              {seeker.email}
                            </p>
                            <p className="flex items-center gap-2">
                              <Phone className="h-4 w-4" />
                              {seeker.phone}
                            </p>
                            <p className="flex items-center gap-2">
                              <Award className="h-4 w-4" />
                              Experience: {seeker.experience}
                            </p>
                            <p className="flex items-center gap-2">
                              <Calendar className="h-4 w-4" />
                              Applied: {seeker.appliedDate}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="border-orange-300" onClick={() => notifyDemoAction('Resume download')}>
                          <Download className="h-4 w-4 mr-1" />
                          Resume
                        </Button>
                        <Button size="sm" className="bg-gradient-to-r from-orange-600 to-red-600" onClick={() => notifyDemoAction('Interview scheduling')}>
                          <Calendar className="h-4 w-4 mr-1" />
                          Schedule
                        </Button>
                      </div>
                    </div>
                  </GlassyCard>
                ))}
                {filteredJobSeekers.length === 0 && (
                  <p className="rounded-lg border border-dashed border-orange-300 p-6 text-center text-gray-600">
                    No sample applicants match this search.
                  </p>
                )}
              </div>
            </GlassyCard>
          </TabsContent>

          {/* Clients Tab */}
          <TabsContent value="clients" className="space-y-6">
            <GlassyCard gradient="neutral" className="p-6">
              <div className="space-y-4">
                {clients.map((client, index) => (
                  <GlassyCard key={index} gradient="blue" delay={index * 0.1} className="p-5">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="bg-gradient-to-br from-blue-500 to-cyan-600 p-3 rounded-xl shadow-lg flex-shrink-0">
                          <UserCheck className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="text-lg text-gray-800">{client.company}</h4>
                              <p className="text-sm text-gray-600">Contact: {client.contactPerson}</p>
                            </div>
                            <Badge className={`bg-${client.statusColor}-500 text-white`}>
                              {client.status}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600 mt-3">
                            <p className="flex items-center gap-2">
                              <Mail className="h-4 w-4" />
                              {client.email}
                            </p>
                            <p className="flex items-center gap-2">
                              <Phone className="h-4 w-4" />
                              {client.phone}
                            </p>
                            <p className="flex items-center gap-2">
                              <Briefcase className="h-4 w-4" />
                              Projects: {client.projectsCount}
                            </p>
                            <p className="flex items-center gap-2">
                              <DollarSign className="h-4 w-4" />
                              Value: {client.contractValue}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="border-blue-300" onClick={() => notifyDemoAction('Client profile view')}>
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" className="bg-gradient-to-r from-blue-600 to-cyan-600" onClick={() => notifyDemoAction('Client contact')}>
                          <Mail className="h-4 w-4 mr-1" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </GlassyCard>
                ))}
              </div>
            </GlassyCard>
          </TabsContent>

          {/* Investors Tab */}
          <TabsContent value="investors" className="space-y-6">
            <GlassyCard gradient="neutral" className="p-6">
              <div className="space-y-4">
                {investors.map((investor, index) => (
                  <GlassyCard key={index} gradient="purple" delay={index * 0.1} className="p-5">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="bg-gradient-to-br from-purple-500 to-indigo-600 p-3 rounded-xl shadow-lg flex-shrink-0">
                          <TrendingUp className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="text-lg text-gray-800">{investor.name}</h4>
                              <p className="text-sm text-gray-600">{investor.firm}</p>
                            </div>
                            <Badge className={`bg-${investor.statusColor}-500 text-white`}>
                              {investor.status}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600 mt-3">
                            <p className="flex items-center gap-2">
                              <Mail className="h-4 w-4" />
                              {investor.email}
                            </p>
                            <p className="flex items-center gap-2">
                              <Phone className="h-4 w-4" />
                              {investor.phone}
                            </p>
                            <p className="flex items-center gap-2">
                              <DollarSign className="h-4 w-4" />
                              Investment: {investor.investmentAmount}
                            </p>
                            <p className="flex items-center gap-2">
                              <Calendar className="h-4 w-4" />
                              Date: {investor.investmentDate}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="border-purple-300" onClick={() => notifyDemoAction('Investor profile view')}>
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" className="bg-gradient-to-r from-purple-600 to-indigo-600" onClick={() => notifyDemoAction('Investor report view')}>
                          <FileText className="h-4 w-4 mr-1" />
                          Reports
                        </Button>
                      </div>
                    </div>
                  </GlassyCard>
                ))}
              </div>
            </GlassyCard>
          </TabsContent>
        </Tabs>

        {/* Recent Activities Sidebar */}
        <div className="mt-8">
          <GlassyCard gradient="teal" className="p-6">
            <h3 className="text-lg mb-4 text-gray-800 flex items-center gap-2">
              <Clock className="h-5 w-5 text-teal-600" />
              Recent Activities
            </h3>
            <div className="space-y-3">
              {recentActivities.map((activity, index) => (
                <div key={index} className="bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-white/30">
                  <p className="text-sm text-gray-800 mb-1">{activity.action}</p>
                  <p className="text-xs text-gray-600 mb-2">{activity.details}</p>
                  <p className="text-xs text-gray-400">{activity.time}</p>
                </div>
              ))}
            </div>
          </GlassyCard>
        </div>
      </div>
    </div>
  );
}
