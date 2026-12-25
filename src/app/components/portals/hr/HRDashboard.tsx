import { useEffect, useState } from 'react';
import { LogOut, Users, Briefcase, TrendingUp, UserCheck, Clock, DollarSign, Search, Filter, FileText, Mail, Phone, Calendar, Award, UserPlus, Download, Eye } from 'lucide-react';
import { Button } from '../../ui/button';
import { GlassyCard } from '../../ui/glassy-card';
import { motion } from 'motion/react';
import { Badge } from '../../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { downloadDemoCsv } from '../portalDemo';
import { toast } from 'sonner@2.0.3';
import { BrandLogo } from '../../BrandLogo';
import { listApplicationsForHR, updateApplicationStatus, type ApplicationStatus, type JobApplication } from '../../../services/modules/recruitmentService';
import { usePortalCollection } from '../../../hooks/usePortalCollection';
import { DemoResetButton } from '../DemoResetButton';
import { DemoNotificationCenter } from '../DemoNotificationCenter';

interface HRSampleInterview {
  id: string;
  applicantName: string;
  interviewAt: string;
}

interface HRDetails {
  title: string;
  fields: Array<{ label: string; value: string }>;
}

function applicationStatusColor(status: ApplicationStatus): 'green' | 'blue' | 'orange' | 'red' {
  if (status === 'Interview Scheduled' || status === 'Shortlisted' || status === 'Offer') {
    return 'green';
  }
  if (status === 'Under Review') {
    return 'blue';
  }
  return status === 'Rejected' ? 'red' : 'orange';
}

const applicationStatuses: ApplicationStatus[] = [
  'Submitted',
  'Under Review',
  'Shortlisted',
  'Interview Scheduled',
  'Offer',
  'Rejected',
];

interface HRDashboardProps {
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function HRDashboard({ onNavigate, onLogout }: HRDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [applicantSearchQuery, setApplicantSearchQuery] = useState('');
  const [employeeStatusFilter, setEmployeeStatusFilter] = useState('all');
  const [applicantStatusFilter, setApplicantStatusFilter] = useState('all');
  const [addEmployeeOpen, setAddEmployeeOpen] = useState(false);
  const [newEmployee, setNewEmployee] = useState({ name: '', email: '', department: '', position: '' });
  const [selectedDetails, setSelectedDetails] = useState<HRDetails | null>(null);
  const [selectedApplicant, setSelectedApplicant] = useState('');
  const [selectedApplicationId, setSelectedApplicationId] = useState<string | null>(null);
  const [interviewDate, setInterviewDate] = useState('');
  const [interviewTime, setInterviewTime] = useState('');
  const [submittedApplications, setSubmittedApplications] = useState<JobApplication[]>([]);
  const [isLoadingApplicants, setIsLoadingApplicants] = useState(true);
  const [updatingApplicationId, setUpdatingApplicationId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    listApplicationsForHR()
      .then((response) => {
        if (!active) {
          return;
        }
        if (!response.success) {
          toast.error(response.message);
          return;
        }
        setSubmittedApplications(response.data);
      })
      .catch((error) => {
        if (active) {
          toast.error(error instanceof Error ? error.message : 'Unable to load demo applicants.');
        }
      })
      .finally(() => {
        if (active) {
          setIsLoadingApplicants(false);
        }
      });

    return () => { active = false; };
  }, []);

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
  const { records: employeeRecords, updateRecords: updateEmployeeRecords, isLoading: employeesLoading } = usePortalCollection('hr', 'employee-directory', employees);
  const { records: sampleInterviews, updateRecords: updateSampleInterviews } = usePortalCollection<HRSampleInterview>('hr', 'sample-interviews', []);
  const scheduledInterviews = Object.fromEntries(sampleInterviews.map((interview) => [interview.applicantName, interview.interviewAt]));
  const displayedStats = stats.map((stat) => (
    stat.label === 'Total Employees'
      ? { ...stat, value: String(487 + employeeRecords.length - employees.length) }
      : stat
  ));
  const openDetails = (title: string, fields: HRDetails['fields']) => setSelectedDetails({ title, fields });

  const jobSeekers = [
    {
      name: 'Alex Thompson',
      email: 'alex.t@example.com',
      phone: '+1 (555) 456-7890',
      appliedFor: 'Full Stack Developer',
      experience: '5 years',
      status: 'Interview Scheduled',
      statusColor: 'blue' as const,
      appliedDate: '2026-12-18',
    },
    {
      name: 'Jessica Williams',
      email: 'jessica.w@example.com',
      phone: '+1 (555) 567-8901',
      appliedFor: 'UI/UX Designer',
      experience: '3 years',
      status: 'Under Review',
      statusColor: 'orange' as const,
      appliedDate: '2026-12-20',
    },
    {
      name: 'David Martinez',
      email: 'david.m@example.com',
      phone: '+1 (555) 678-9012',
      appliedFor: 'DevOps Engineer',
      experience: '4 years',
      status: 'Shortlisted',
      statusColor: 'green' as const,
      appliedDate: '2026-12-16',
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

  const filteredEmployees = employeeRecords.filter((employee) =>
    `${employee.name} ${employee.id} ${employee.department}`.toLowerCase().includes(searchQuery.trim().toLowerCase())
    && (employeeStatusFilter === 'all' || employee.status.toLowerCase() === employeeStatusFilter),
  );
  const applicantRows = [
    ...submittedApplications.map((application) => ({
      name: application.candidateName,
      email: application.email,
      phone: 'Not provided',
      appliedFor: application.jobTitle,
      experience: 'Not provided',
      status: application.status,
      statusColor: applicationStatusColor(application.status),
      appliedDate: application.appliedAt.slice(0, 10),
      applicationId: application.id,
      interviewAt: application.interviewAt,
    })),
    ...jobSeekers.map((seeker) => ({
      ...seeker,
      applicationId: undefined,
      interviewAt: undefined,
    })),
  ];
  const filteredJobSeekers = applicantRows.filter((seeker) => {
    const status = seeker.applicationId
      ? seeker.status.toLowerCase()
      : scheduledInterviews[seeker.name] ? 'interview scheduled' : seeker.status.toLowerCase();
    return `${seeker.name} ${seeker.appliedFor} ${status}`.toLowerCase().includes(applicantSearchQuery.trim().toLowerCase())
      && (applicantStatusFilter === 'all' || status === applicantStatusFilter);
  });

  const handleAddEmployee = async () => {
    const name = newEmployee.name.trim();
    const email = newEmployee.email.trim().toLowerCase();
    const department = newEmployee.department.trim();
    const position = newEmployee.position.trim();
    if (!name || !email || !department || !position) {
      toast.error('Complete all employee fields before adding the sample record.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error('Enter a valid email address.');
      return;
    }
    if (employeeRecords.some((employee) => employee.email.toLowerCase() === email)) {
      toast.error('An employee with that email is already in this sample list.');
      return;
    }

    const nextNumber = Math.max(0, ...employeeRecords.map((employee) => Number(employee.id.replace('EMP', '')))) + 1;
    const saved = await updateEmployeeRecords((current) => [{
      id: `EMP${String(nextNumber).padStart(3, '0')}`,
      name,
      email,
      phone: 'Not provided',
      department,
      position,
      joinDate: new Date().toISOString().slice(0, 10),
      status: 'Active',
      statusColor: 'green' as const,
    }, ...current]);
    if (!saved) return;
    setNewEmployee({ name: '', email: '', department: '', position: '' });
    setAddEmployeeOpen(false);
    toast.success('Employee record saved in this browser.');
  };

  const handleScheduleInterview = async () => {
    if (!selectedApplicant || !interviewDate || !interviewTime) {
      toast.error('Choose an interview date and time.');
      return;
    }
    if (interviewDate < new Date().toISOString().slice(0, 10)) {
      toast.error('Choose today or a future date.');
      return;
    }
    const interviewAt = `${interviewDate} at ${interviewTime}`;
    if (selectedApplicationId) {
      void updateApplicationStatus(selectedApplicationId, 'Interview Scheduled', interviewAt)
        .then((response) => {
          if (!response.success) {
            toast.error(response.message);
            return;
          }
          setSubmittedApplications((current) => current.map((application) =>
            application.id === response.data.id ? response.data : application,
          ));
          toast.success('Interview time saved in this browser. No calendar invitation was sent.');
          setSelectedApplicant('');
          setSelectedApplicationId(null);
          setInterviewDate('');
          setInterviewTime('');
        })
        .catch((error) => toast.error(error instanceof Error ? error.message : 'Unable to save the demo interview.'));
      return;
    }

    const saved = await updateSampleInterviews((current) => [
      ...current.filter((interview) => interview.applicantName !== selectedApplicant),
      { id: crypto.randomUUID(), applicantName: selectedApplicant, interviewAt },
    ]);
    if (!saved) return;
    toast.success('Interview time saved in this browser. No calendar invitation was sent.');
    setSelectedApplicant('');
    setInterviewDate('');
    setInterviewTime('');
  };

  const handleApplicationStatusChange = async (applicationId: string, status: ApplicationStatus) => {
    setUpdatingApplicationId(applicationId);
    try {
      const response = await updateApplicationStatus(applicationId, status);
      if (!response.success) {
        toast.error(response.message);
        return;
      }
      setSubmittedApplications((current) => current.map((application) =>
        application.id === applicationId ? response.data : application,
      ));
      toast.success('Candidate status saved in this browser demo.');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to update the demo application.');
    } finally {
      setUpdatingApplicationId(null);
    }
  };

  const handleLogout = () => {
    onLogout();
    onNavigate('home');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-cyan-50">
      {/* Header */}
      <div className="bg-white/95 backdrop-blur-sm text-slate-900 shadow-md sticky top-0 z-40 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center gap-3">
              <div className="bg-white p-1 rounded-lg border border-slate-200 shadow-sm">
                <BrandLogo compact />
              </div>
              <div>
                <h1 className="text-lg md:text-xl">Rudrants</h1>
                <p className="text-xs md:text-sm text-slate-600">Talent & Workforce Portal</p>
              </div>
            </div>
            <div className="flex items-center gap-2 md:gap-4">
              <DemoNotificationCenter portal="hr" />
              <DemoResetButton />
              <Button
                onClick={handleLogout}
                variant="outline"
                className="border-slate-300 text-slate-700 hover:bg-slate-100 text-sm md:text-base"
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
                <Button className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 shadow-lg" onClick={() => setAddEmployeeOpen(true)}>
                  <UserPlus className="h-4 w-4 mr-2" /> Add Employee
                </Button>
                <Button
                  variant="outline"
                  className="border-teal-300"
                  onClick={() => downloadDemoCsv(
                    'rudrants-employee-sample.csv',
                    ['ID', 'Name', 'Email', 'Department', 'Position', 'Status'],
                    employeeRecords.map((employee) => [employee.id, employee.name, employee.email, employee.department, employee.position, employee.status]),
                  )}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export Sample Report
                </Button>
              </div>
            </div>
          </GlassyCard>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          {displayedStats.map((stat, index) => {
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
                <Select value={employeeStatusFilter} onValueChange={setEmployeeStatusFilter}>
                  <SelectTrigger aria-label="Filter employees by status" className="w-full md:w-52">
                    <Filter className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="All statuses" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All statuses</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="on leave">On Leave</SelectItem>
                  </SelectContent>
                </Select>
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
                        <Button size="sm" variant="outline" className="border-teal-300" onClick={() => openDetails(`Employee profile: ${employee.name}`, [
                          { label: 'Employee ID', value: employee.id },
                          { label: 'Role', value: employee.position },
                          { label: 'Department', value: employee.department },
                          { label: 'Status', value: employee.status },
                          { label: 'Email', value: employee.email },
                          { label: 'Phone', value: employee.phone },
                          { label: 'Start date', value: employee.joinDate },
                        ])}>
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" className="bg-gradient-to-r from-teal-600 to-cyan-600" onClick={() => openDetails(`Employee profile: ${employee.name}`, [
                          { label: 'Employee ID', value: employee.id },
                          { label: 'Role', value: employee.position },
                          { label: 'Department', value: employee.department },
                          { label: 'Status', value: employee.status },
                          { label: 'Email', value: employee.email },
                          { label: 'Phone', value: employee.phone },
                          { label: 'Start date', value: employee.joinDate },
                        ])}>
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
                <Select value={applicantStatusFilter} onValueChange={setApplicantStatusFilter}>
                  <SelectTrigger aria-label="Filter applicants by status" className="w-full md:w-56">
                    <Filter className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="All applicant statuses" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All statuses</SelectItem>
                    <SelectItem value="submitted">Submitted</SelectItem>
                    <SelectItem value="interview scheduled">Interview Scheduled</SelectItem>
                    <SelectItem value="under review">Under Review</SelectItem>
                    <SelectItem value="shortlisted">Shortlisted</SelectItem>
                    <SelectItem value="offer">Offer</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {isLoadingApplicants && (
                <p className="mb-4 text-sm text-gray-600" role="status">Loading submitted demo applications...</p>
              )}
              <div className="space-y-4">
                {filteredJobSeekers.map((seeker, index) => (
                  <GlassyCard key={seeker.applicationId ?? seeker.email} gradient="orange" delay={index * 0.1} className="p-5">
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
                            <Badge className={`${!seeker.applicationId && scheduledInterviews[seeker.name] ? 'bg-green-500' : `bg-${seeker.statusColor}-500`} text-white`}>
                              {seeker.applicationId ? seeker.status : scheduledInterviews[seeker.name] ? 'Interview Scheduled' : seeker.status}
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
                          {(seeker.interviewAt || scheduledInterviews[seeker.name]) && (
                            <p className="mt-2 text-sm text-orange-800">Demo interview: {seeker.interviewAt ?? scheduledInterviews[seeker.name]}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="border-orange-300" onClick={() => downloadDemoCsv(
                          `candidate-summary-${seeker.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.csv`,
                          ['Name', 'Email', 'Position', 'Experience', 'Status', 'Applied date', 'Notice'],
                          [[seeker.name, seeker.email, seeker.appliedFor, seeker.experience, seeker.status, seeker.appliedDate, 'Illustrative candidate summary; not an uploaded resume.']],
                        )}>
                          <Download className="h-4 w-4 mr-1" />
                          Download summary
                        </Button>
                        <Button size="sm" className="bg-gradient-to-r from-orange-600 to-red-600" onClick={() => {
                          setSelectedApplicant(seeker.name);
                          setSelectedApplicationId(seeker.applicationId ?? null);
                          setInterviewDate('');
                          setInterviewTime('');
                        }}>
                          <Calendar className="h-4 w-4 mr-1" />
                          {seeker.interviewAt || scheduledInterviews[seeker.name] ? 'Reschedule' : 'Schedule'}
                        </Button>
                      </div>
                    </div>
                    {seeker.applicationId && (
                      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-orange-200 pt-4">
                        <Label htmlFor={`candidate-status-${seeker.applicationId}`}>Application status</Label>
                        <Select
                          value={seeker.status}
                          onValueChange={(value) => {
                            const nextStatus = applicationStatuses.find((status) => status === value);
                            if (nextStatus) {
                              void handleApplicationStatusChange(seeker.applicationId!, nextStatus);
                            }
                          }}
                        >
                          <SelectTrigger
                            id={`candidate-status-${seeker.applicationId}`}
                            aria-label={`Update status for ${seeker.name}`}
                            disabled={updatingApplicationId === seeker.applicationId}
                            className="w-full sm:w-56"
                          >
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {applicationStatuses.map((status) => (
                              <SelectItem key={status} value={status}>{status}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}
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
                        <Button size="sm" variant="outline" className="border-blue-300" onClick={() => openDetails(`Client profile: ${client.company}`, [
                          { label: 'Contact', value: client.contactPerson },
                          { label: 'Email', value: client.email },
                          { label: 'Phone', value: client.phone },
                          { label: 'Active projects', value: String(client.projectsCount) },
                          { label: 'Contract value', value: client.contractValue },
                          { label: 'Status', value: client.status },
                        ])}>
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button asChild size="sm" className="bg-gradient-to-r from-blue-600 to-cyan-600">
                          <a href={`mailto:${client.email}?subject=${encodeURIComponent(`Rudrants account follow-up: ${client.company}`)}`}>
                            <Mail className="h-4 w-4 mr-1" />
                            Contact
                          </a>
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
                        <Button size="sm" variant="outline" className="border-purple-300" onClick={() => openDetails(`Investor profile: ${investor.name}`, [
                          { label: 'Firm', value: investor.firm },
                          { label: 'Email', value: investor.email },
                          { label: 'Phone', value: investor.phone },
                          { label: 'Investment', value: investor.investmentAmount },
                          { label: 'Investment date', value: investor.investmentDate },
                          { label: 'Status', value: investor.status },
                        ])}>
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" className="bg-gradient-to-r from-purple-600 to-indigo-600" onClick={() => downloadDemoCsv(
                          `investor-summary-${investor.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.csv`,
                          ['Investor', 'Firm', 'Investment', 'Date', 'Status'],
                          [[investor.name, investor.firm, investor.investmentAmount, investor.investmentDate, investor.status]],
                        )}>
                          <FileText className="h-4 w-4 mr-1" />
                          Download report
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

      <Dialog open={addEmployeeOpen} onOpenChange={setAddEmployeeOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add sample employee</DialogTitle>
            <DialogDescription>This creates a temporary sample row in this page only. It does not create an HR record.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="hr-new-employee-name">Full name</Label>
              <Input id="hr-new-employee-name" className="mt-1" value={newEmployee.name} onChange={(event) => setNewEmployee((current) => ({ ...current, name: event.target.value }))} />
            </div>
            <div>
              <Label htmlFor="hr-new-employee-email">Work email</Label>
              <Input id="hr-new-employee-email" type="email" className="mt-1" value={newEmployee.email} onChange={(event) => setNewEmployee((current) => ({ ...current, email: event.target.value }))} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="hr-new-employee-department">Department</Label>
                <Input id="hr-new-employee-department" className="mt-1" value={newEmployee.department} onChange={(event) => setNewEmployee((current) => ({ ...current, department: event.target.value }))} />
              </div>
              <div>
                <Label htmlFor="hr-new-employee-position">Position</Label>
                <Input id="hr-new-employee-position" className="mt-1" value={newEmployee.position} onChange={(event) => setNewEmployee((current) => ({ ...current, position: event.target.value }))} />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setAddEmployeeOpen(false)}>Cancel</Button>
              <Button onClick={handleAddEmployee} disabled={employeesLoading}>Save employee record</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(selectedApplicant)} onOpenChange={(open) => {
        if (!open) {
          setSelectedApplicant('');
          setSelectedApplicationId(null);
        }
      }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Schedule an interview</DialogTitle>
            <DialogDescription>The interview time is saved in this browser. No calendar invitation is sent.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <p className="font-medium">{selectedApplicant}</p>
            <div>
              <Label htmlFor="hr-interview-date">Date</Label>
              <Input id="hr-interview-date" type="date" min={new Date().toISOString().slice(0, 10)} className="mt-1" value={interviewDate} onChange={(event) => setInterviewDate(event.target.value)} />
            </div>
            <div>
              <Label htmlFor="hr-interview-time">Time</Label>
              <Input id="hr-interview-time" type="time" className="mt-1" value={interviewTime} onChange={(event) => setInterviewTime(event.target.value)} />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => {
                setSelectedApplicant('');
                setSelectedApplicationId(null);
              }}>Cancel</Button>
              <Button onClick={handleScheduleInterview}>Save interview time</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={selectedDetails !== null} onOpenChange={(open) => {
        if (!open) setSelectedDetails(null);
      }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedDetails?.title}</DialogTitle>
            <DialogDescription>Illustrative records for the browser-based HR demo.</DialogDescription>
          </DialogHeader>
          {selectedDetails && (
            <dl className="grid gap-3 sm:grid-cols-2">
              {selectedDetails.fields.map((field) => (
                <div key={field.label}>
                  <dt className="text-sm text-gray-500">{field.label}</dt>
                  <dd className="break-words font-medium text-gray-900">{field.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
