import { useState } from 'react';
import { LogOut, Shield, Users, Briefcase, TrendingUp, UserCheck, BarChart3, DollarSign, Bell, PieChart, ArrowUpRight, ArrowDownRight, Calendar, Award, Building2 } from 'lucide-react';
import { Button } from '../../ui/button';
import { GlassyCard } from '../../ui/glassy-card';
import { motion } from 'motion/react';
import { Badge } from '../../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { notifyDemoAction } from '../portalDemo';

interface CompanyDashboardProps {
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function CompanyDashboard({ onNavigate, onLogout }: CompanyDashboardProps) {
  const overallMetrics = [
    { 
      label: 'Total Employees', 
      value: '487', 
      icon: Users, 
      color: 'teal' as const, 
      change: '+12',
      trend: 'up' as const,
      period: 'vs last month',
    },
    { 
      label: 'Active Clients', 
      value: '43', 
      icon: UserCheck, 
      color: 'blue' as const, 
      change: '+8',
      trend: 'up' as const,
      period: 'vs last quarter',
    },
    { 
      label: 'Revenue (YTD)', 
      value: '$12.5M', 
      icon: DollarSign, 
      color: 'green' as const, 
      change: '+23%',
      trend: 'up' as const,
      period: 'vs last year',
    },
    { 
      label: 'Active Investors', 
      value: '8', 
      icon: TrendingUp, 
      color: 'purple' as const, 
      change: '+2',
      trend: 'up' as const,
      period: 'new this year',
    },
  ];

  const departmentStats = [
    { department: 'Engineering', count: 187, percentage: 38 },
    { department: 'Sales & Marketing', count: 95, percentage: 20 },
    { department: 'Operations', count: 82, percentage: 17 },
    { department: 'HR & Admin', count: 45, percentage: 9 },
    { department: 'Finance', count: 38, percentage: 8 },
    { department: 'Others', count: 40, percentage: 8 },
  ];

  const revenueByService = [
    { service: 'Cloud Services', revenue: '$3.2M', percentage: 26, color: 'blue' as const },
    { service: 'Digital Transformation', revenue: '$2.8M', percentage: 22, color: 'purple' as const },
    { service: 'IT Staffing', revenue: '$2.1M', percentage: 17, color: 'teal' as const },
    { service: 'Data & Analytics', revenue: '$1.9M', percentage: 15, color: 'orange' as const },
    { service: 'Cybersecurity', revenue: '$1.5M', percentage: 12, color: 'red' as const },
    { service: 'Others', revenue: '$1.0M', percentage: 8, color: 'gray' as const },
  ];

  const topClients = [
    {
      name: 'Acme Corporation',
      industry: 'Manufacturing',
      contractValue: '$480K',
      projects: 5,
      satisfaction: 4.8,
      status: 'Active',
    },
    {
      name: 'Global Tech Inc',
      industry: 'Technology',
      contractValue: '$650K',
      projects: 7,
      satisfaction: 4.9,
      status: 'Active',
    },
    {
      name: 'HealthCare Systems',
      industry: 'Healthcare',
      contractValue: '$320K',
      projects: 3,
      satisfaction: 4.7,
      status: 'Active',
    },
  ];

  const investmentSummary = [
    {
      investor: 'Venture Capital Partners',
      amount: '$2.5M',
      date: 'Jan 2023',
      equity: '15%',
      type: 'Series A',
    },
    {
      investor: 'Angel Investment Group',
      amount: '$1.2M',
      date: 'Jun 2023',
      equity: '8%',
      type: 'Seed',
    },
    {
      investor: 'Tech Ventures LLC',
      amount: '$800K',
      date: 'Mar 2023',
      equity: '5%',
      type: 'Seed',
    },
  ];

  const recruitmentMetrics = [
    { metric: 'Open Positions', value: '23', color: 'orange' as const },
    { metric: 'Active Applicants', value: '156', color: 'blue' as const },
    { metric: 'Interviews This Week', value: '18', color: 'purple' as const },
    { metric: 'Offers Extended', value: '5', color: 'green' as const },
  ];

  const recentAlerts = [
    { type: 'Critical', message: 'Q4 Financial Report due in 3 days', time: '1 hour ago', color: 'red' as const },
    { type: 'Important', message: 'New client contract awaiting approval', time: '3 hours ago', color: 'orange' as const },
    { type: 'Info', message: 'Monthly all-hands meeting scheduled', time: '5 hours ago', color: 'blue' as const },
  ];

  const handleLogout = () => {
    onLogout();
    onNavigate('home');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 via-slate-900 to-black text-white shadow-lg sticky top-0 z-40 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center gap-3">
              <div className="bg-white/10 backdrop-blur-md p-2 rounded-lg border border-white/20">
                <Shield className="h-6 w-6 md:h-8 md:w-8 text-amber-400" />
              </div>
              <div>
                <h1 className="text-lg md:text-xl">Company Portal</h1>
                <p className="text-xs md:text-sm text-slate-300">Enterprise Management System</p>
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
                  3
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
          <GlassyCard gradient="neutral" className="p-6 md:p-8 bg-gradient-to-r from-slate-900/5 to-slate-800/5">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="text-2xl md:text-3xl mb-2 text-gray-800">Executive Dashboard</h2>
                <p className="text-gray-600">Unified view of all business operations and stakeholders</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 shadow-lg" onClick={() => notifyDemoAction('Company analytics')}>
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Analytics
                </Button>
                <Button variant="outline" className="border-slate-300" onClick={() => notifyDemoAction('Company calendar')}>
                  <Calendar className="h-4 w-4 mr-2" />
                  Calendar
                </Button>
              </div>
            </div>
          </GlassyCard>
        </motion.div>

        {/* Overall Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          {overallMetrics.map((metric, index) => {
            const Icon = metric.icon;
            const TrendIcon = metric.trend === 'up' ? ArrowUpRight : ArrowDownRight;
            return (
              <GlassyCard key={index} gradient={metric.color} delay={index * 0.1} className="p-4 md:p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className={`bg-gradient-to-br from-${metric.color}-500 to-${metric.color}-600 p-2 md:p-3 rounded-xl shadow-lg`}>
                    <Icon className="h-5 w-5 md:h-6 md:w-6 text-white" />
                  </div>
                  <Badge className={`${metric.trend === 'up' ? 'bg-green-500/20 text-green-700 border-green-300' : 'bg-red-500/20 text-red-700 border-red-300'} flex items-center gap-1`}>
                    <TrendIcon className="h-3 w-3" />
                    {metric.change}
                  </Badge>
                </div>
                <div className="text-2xl md:text-3xl text-gray-800 mb-1">{metric.value}</div>
                <div className="text-sm md:text-base text-gray-600 mb-1">{metric.label}</div>
                <div className="text-xs text-gray-500">{metric.period}</div>
              </GlassyCard>
            );
          })}
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="workforce">Workforce</TabsTrigger>
            <TabsTrigger value="clients">Clients</TabsTrigger>
            <TabsTrigger value="investors">Investors</TabsTrigger>
            <TabsTrigger value="recruitment">Recruitment</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Revenue by Service */}
              <GlassyCard gradient="blue" className="p-6">
                <h3 className="text-lg mb-4 text-gray-800 flex items-center gap-2">
                  <PieChart className="h-5 w-5 text-blue-600" />
                  Revenue by Service (YTD)
                </h3>
                <div className="space-y-3">
                  {revenueByService.map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-700">{item.service}</span>
                        <span className="text-gray-800">{item.revenue}</span>
                      </div>
                      <div className="h-2 bg-white/50 rounded-full overflow-hidden">
                        <div 
                          className={`h-full bg-gradient-to-r from-${item.color}-500 to-${item.color}-600 rounded-full`}
                          style={{ width: `${item.percentage}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500">{item.percentage}% of total revenue</p>
                    </div>
                  ))}
                </div>
              </GlassyCard>

              {/* Department Distribution */}
              <GlassyCard gradient="teal" className="p-6">
                <h3 className="text-lg mb-4 text-gray-800 flex items-center gap-2">
                  <Users className="h-5 w-5 text-teal-600" />
                  Workforce Distribution
                </h3>
                <div className="space-y-3">
                  {departmentStats.map((dept, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-700">{dept.department}</span>
                        <span className="text-gray-800">{dept.count} employees</span>
                      </div>
                      <div className="h-2 bg-white/50 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-teal-500 to-cyan-600 rounded-full"
                          style={{ width: `${dept.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassyCard>
            </div>

            {/* Alerts */}
            <GlassyCard gradient="orange" className="p-6">
              <h3 className="text-lg mb-4 text-gray-800 flex items-center gap-2">
                <Bell className="h-5 w-5 text-orange-600" />
                Recent Alerts & Notifications
              </h3>
              <div className="space-y-3">
                {recentAlerts.map((alert, index) => (
                  <div key={index} className="bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-white/30 flex items-start gap-3">
                    <Badge className={`bg-${alert.color}-500 text-white`}>
                      {alert.type}
                    </Badge>
                    <div className="flex-1">
                      <p className="text-sm text-gray-800 mb-1">{alert.message}</p>
                      <p className="text-xs text-gray-500">{alert.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassyCard>
          </TabsContent>

          {/* Workforce Tab */}
          <TabsContent value="workforce" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {departmentStats.map((dept, index) => (
                <GlassyCard key={index} gradient="teal" delay={index * 0.1} className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="bg-gradient-to-br from-teal-500 to-cyan-600 p-3 rounded-xl shadow-lg">
                      <Users className="h-5 w-5 text-white" />
                    </div>
                  </div>
                  <div className="text-2xl text-gray-800 mb-1">{dept.count}</div>
                  <div className="text-sm text-gray-600">{dept.department}</div>
                  <div className="text-xs text-gray-500 mt-2">{dept.percentage}% of total</div>
                </GlassyCard>
              ))}
            </div>

            <GlassyCard gradient="neutral" className="p-6">
              <h3 className="text-lg mb-4 text-gray-800">Workforce Analytics</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-white/30">
                  <p className="text-sm text-gray-600 mb-2">Average Tenure</p>
                  <p className="text-2xl text-gray-800">3.2 years</p>
                </div>
                <div className="bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-white/30">
                  <p className="text-sm text-gray-600 mb-2">Attrition Rate</p>
                  <p className="text-2xl text-gray-800">8.5%</p>
                </div>
                <div className="bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-white/30">
                  <p className="text-sm text-gray-600 mb-2">Employee Satisfaction</p>
                  <p className="text-2xl text-gray-800">4.6/5</p>
                </div>
              </div>
            </GlassyCard>
          </TabsContent>

          {/* Clients Tab */}
          <TabsContent value="clients" className="space-y-6">
            <div className="space-y-4">
              {topClients.map((client, index) => (
                <GlassyCard key={index} gradient="blue" delay={index * 0.1} className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="bg-gradient-to-br from-blue-500 to-cyan-600 p-3 rounded-xl shadow-lg flex-shrink-0">
                        <Building2 className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg text-gray-800 mb-1">{client.name}</h4>
                        <p className="text-sm text-gray-600 mb-3">{client.industry}</p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          <div>
                            <p className="text-xs text-gray-500">Contract Value</p>
                            <p className="text-sm text-gray-800">{client.contractValue}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Projects</p>
                            <p className="text-sm text-gray-800">{client.projects}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Satisfaction</p>
                            <p className="text-sm text-gray-800">{client.satisfaction}/5.0</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Status</p>
                            <Badge className="bg-green-500 text-white">{client.status}</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </GlassyCard>
              ))}
            </div>
          </TabsContent>

          {/* Investors Tab */}
          <TabsContent value="investors" className="space-y-6">
            <div className="space-y-4">
              {investmentSummary.map((investment, index) => (
                <GlassyCard key={index} gradient="purple" delay={index * 0.1} className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="bg-gradient-to-br from-purple-500 to-indigo-600 p-3 rounded-xl shadow-lg flex-shrink-0">
                        <TrendingUp className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg text-gray-800 mb-1">{investment.investor}</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
                          <div>
                            <p className="text-xs text-gray-500">Investment</p>
                            <p className="text-sm text-gray-800">{investment.amount}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Date</p>
                            <p className="text-sm text-gray-800">{investment.date}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Equity</p>
                            <p className="text-sm text-gray-800">{investment.equity}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Round</p>
                            <Badge className="bg-purple-500 text-white">{investment.type}</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </GlassyCard>
              ))}
            </div>

            <GlassyCard gradient="neutral" className="p-6">
              <h3 className="text-lg mb-4 text-gray-800">Investment Summary</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-white/30">
                  <p className="text-sm text-gray-600 mb-2">Total Raised</p>
                  <p className="text-2xl text-gray-800">$4.5M</p>
                </div>
                <div className="bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-white/30">
                  <p className="text-sm text-gray-600 mb-2">Company Valuation</p>
                  <p className="text-2xl text-gray-800">$25M</p>
                </div>
                <div className="bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-white/30">
                  <p className="text-sm text-gray-600 mb-2">Investors</p>
                  <p className="text-2xl text-gray-800">8</p>
                </div>
              </div>
            </GlassyCard>
          </TabsContent>

          {/* Recruitment Tab */}
          <TabsContent value="recruitment" className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {recruitmentMetrics.map((metric, index) => (
                <GlassyCard key={index} gradient={metric.color} delay={index * 0.1} className="p-5">
                  <div className={`bg-gradient-to-br from-${metric.color}-500 to-${metric.color}-600 p-3 rounded-xl shadow-lg mb-3 inline-block`}>
                    <Briefcase className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-2xl text-gray-800 mb-1">{metric.value}</div>
                  <div className="text-sm text-gray-600">{metric.metric}</div>
                </GlassyCard>
              ))}
            </div>

            <GlassyCard gradient="orange" className="p-6">
              <h3 className="text-lg mb-4 text-gray-800 flex items-center gap-2">
                <Award className="h-5 w-5 text-orange-600" />
                Hiring Pipeline
              </h3>
              <div className="space-y-4">
                <div className="bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-white/30">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-700">Application Review</span>
                    <span className="text-sm text-gray-800">89 candidates</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-orange-500 to-red-600 rounded-full" style={{ width: '57%' }}></div>
                  </div>
                </div>
                <div className="bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-white/30">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-700">Phone Screening</span>
                    <span className="text-sm text-gray-800">34 candidates</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-600 rounded-full" style={{ width: '22%' }}></div>
                  </div>
                </div>
                <div className="bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-white/30">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-700">Technical Interview</span>
                    <span className="text-sm text-gray-800">18 candidates</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full" style={{ width: '12%' }}></div>
                  </div>
                </div>
                <div className="bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-white/30">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-700">Final Round</span>
                    <span className="text-sm text-gray-800">8 candidates</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-green-500 to-emerald-600 rounded-full" style={{ width: '5%' }}></div>
                  </div>
                </div>
              </div>
            </GlassyCard>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
