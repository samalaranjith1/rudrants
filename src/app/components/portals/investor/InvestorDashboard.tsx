import { useState } from 'react';
import { LogOut, TrendingUp, DollarSign, BarChart3, FileText, Download, Calendar, PieChart, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Button } from '../../ui/button';
import { GlassyCard } from '../../ui/glassy-card';
import { motion } from 'motion/react';
import { Badge } from '../../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../ui/dialog';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { downloadDemoCsv } from '../portalDemo';
import { BrandLogo } from '../../BrandLogo';
import { usePortalCollection } from '../../../hooks/usePortalCollection';
import { investorInterestSeed, investorMeetingRequestSeed, investorOpportunitySeed, type InvestorInterest, type InvestorMeetingRequest } from '../../../services/mocks/investorSeedData';
import { toast } from 'sonner@2.0.3';
import { DemoResetButton } from '../DemoResetButton';
import { DemoNotificationCenter } from '../DemoNotificationCenter';

interface InvestorDashboardProps {
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function InvestorDashboard({ onNavigate, onLogout }: InvestorDashboardProps) {
  const [portfolioTab, setPortfolioTab] = useState('all');
  const [meetingOpen, setMeetingOpen] = useState(false);
  const [meetingDate, setMeetingDate] = useState('');
  const [meetingTime, setMeetingTime] = useState('');
  const [meetingNotes, setMeetingNotes] = useState('');
  const { records: interests, updateRecords: updateInterests, isLoading: interestsLoading } = usePortalCollection<InvestorInterest>('investor', 'investment-interests', investorInterestSeed);
  const { records: meetingRequests, updateRecords: updateMeetingRequests, isLoading: meetingsLoading } = usePortalCollection<InvestorMeetingRequest>('investor', 'meeting-requests', investorMeetingRequestSeed);
  const portfolioMetrics = [
    { 
      label: 'Total Investment', 
      value: '$2.5M', 
      icon: DollarSign, 
      color: 'purple' as const, 
      change: '+12.5%',
      trend: 'up' as const,
    },
    { 
      label: 'Current Value', 
      value: '$3.2M', 
      icon: TrendingUp, 
      color: 'green' as const, 
      change: '+28.3%',
      trend: 'up' as const,
    },
    { 
      label: 'Total Returns', 
      value: '$700K', 
      icon: BarChart3, 
      color: 'blue' as const, 
      change: '+35.2%',
      trend: 'up' as const,
    },
    { 
      label: 'Annual ROI', 
      value: '28%', 
      icon: PieChart, 
      color: 'orange' as const, 
      change: '+5.1%',
      trend: 'up' as const,
    },
  ];

  const investments = [
    {
      company: 'Rudrants - Software Tech Solutions',
      sector: 'Artificial Intelligence',
      invested: '$500K',
      currentValue: '$750K',
      roi: '+50%',
      status: 'Performing',
      statusColor: 'green' as const,
      shares: '25,000',
      investedDate: '2023-01-15',
    },
    {
      company: 'CloudScale Infrastructure',
      sector: 'Cloud Services',
      invested: '$750K',
      currentValue: '$1.2M',
      roi: '+60%',
      status: 'Excellent',
      statusColor: 'green' as const,
      shares: '35,000',
      investedDate: '2022-08-20',
    },
    {
      company: 'FinTech Innovations Ltd',
      sector: 'Financial Technology',
      invested: '$600K',
      currentValue: '$720K',
      roi: '+20%',
      status: 'Stable',
      statusColor: 'blue' as const,
      shares: '30,000',
      investedDate: '2023-03-10',
    },
    {
      company: 'HealthTech Systems',
      sector: 'Healthcare',
      invested: '$400K',
      currentValue: '$380K',
      roi: '-5%',
      status: 'Watch',
      statusColor: 'orange' as const,
      shares: '20,000',
      investedDate: '2023-09-05',
    },
  ];

  const recentReports = [
    {
      title: 'Q3 2026 Financial Report',
      date: '2026-12-18',
      type: 'Quarterly Report',
      status: 'New',
    },
    {
      title: 'Annual Performance Review 2025',
      date: '2026-12-12',
      type: 'Annual Report',
      status: 'New',
    },
    {
      title: 'Portfolio Analysis - December',
      date: '2026-12-01',
      type: 'Monthly Report',
      status: 'Read',
    },
  ];

  const upcomingEvents = [
    {
      title: 'Investor Relations Call',
      date: '2027-01-25',
      time: '10:00 AM EST',
      type: 'Virtual Meeting',
    },
    {
      title: 'Q1 2027 Strategy Update',
      date: '2027-02-05',
      time: '2:00 PM EST',
      type: 'Webinar',
    },
    {
      title: 'Annual General Meeting',
      date: '2027-03-15',
      time: '9:00 AM EST',
      type: 'In-Person',
    },
  ];

  const downloadPortfolio = (fileName: string) => {
    downloadDemoCsv(
      fileName,
      ['Company', 'Sector', 'Invested', 'Current value', 'ROI', 'Shares', 'Status'],
      investments.map((investment) => [
        investment.company,
        investment.sector,
        investment.invested,
        investment.currentValue,
        investment.roi,
        investment.shares,
        investment.status,
      ]),
    );
  };

  const handleLogout = () => {
    onLogout();
    onNavigate('home');
  };

  const handleRegisterInterest = async (opportunity: (typeof investorOpportunitySeed)[number]) => {
    if (interests.some((interest) => interest.opportunityId === opportunity.id)) {
      return;
    }
    const saved = await updateInterests((current) => [{
      id: crypto.randomUUID(),
      opportunityId: opportunity.id,
      company: opportunity.company,
      status: 'Interest registered',
      submittedAt: new Date().toISOString(),
    }, ...current]);
    if (saved) toast.success('Investment interest saved in this browser.');
  };

  const handleMeetingRequest = async () => {
    if (!meetingDate || !meetingTime || meetingDate < new Date().toISOString().slice(0, 10)) {
      toast.error('Choose a valid future date and time.');
      return;
    }
    const saved = await updateMeetingRequests((current) => [{
      id: crypto.randomUUID(),
      preferredDate: meetingDate,
      preferredTime: meetingTime,
      notes: meetingNotes.trim(),
      status: 'Request saved',
      submittedAt: new Date().toISOString(),
    }, ...current]);
    if (!saved) return;
    setMeetingDate('');
    setMeetingTime('');
    setMeetingNotes('');
    setMeetingOpen(false);
    toast.success('Meeting request saved in this browser. No meeting has been booked.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">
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
                <p className="text-xs md:text-sm text-slate-600">Portfolio Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-2 md:gap-4">
              <DemoNotificationCenter portal="investor" />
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
          <GlassyCard gradient="purple" className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="text-2xl md:text-3xl mb-2 text-gray-800">Welcome back, Investor!</h2>
                <p className="text-gray-600">Your portfolio has grown by 28.3% this quarter</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 shadow-lg" onClick={() => downloadPortfolio('rudrants-investor-portfolio-sample.csv')}>
                  <Download className="h-4 w-4 mr-2" />
                  Download Report
                </Button>
                <Button variant="outline" className="border-purple-300" onClick={() => setMeetingOpen(true)}>
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Meeting
                </Button>
              </div>
            </div>
          </GlassyCard>
        </motion.div>

        {/* Portfolio Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          {portfolioMetrics.map((metric, index) => {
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
                <div className="text-sm md:text-base text-gray-600">{metric.label}</div>
              </GlassyCard>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
          {/* Investment Portfolio - 2 columns */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl text-gray-800">Investment Portfolio</h3>
                <Button variant="ghost" className="text-purple-600 hover:text-purple-700" onClick={() => setPortfolioTab('all')}>
                  View All
                </Button>
              </div>

              <Tabs value={portfolioTab} onValueChange={setPortfolioTab} className="w-full">
                <TabsList className="grid w-full grid-cols-4 mb-4">
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="performing">Performing</TabsTrigger>
                  <TabsTrigger value="stable">Stable</TabsTrigger>
                  <TabsTrigger value="watch">Watch</TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="space-y-4">
                  {investments.map((investment, index) => (
                    <GlassyCard key={index} gradient="blue" delay={index * 0.1} className="p-5 md:p-6">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="text-lg text-gray-800 mb-1">{investment.company}</h4>
                              <p className="text-sm text-gray-600">{investment.sector}</p>
                            </div>
                            <Badge className={`bg-${investment.statusColor}-500 text-white`}>
                              {investment.status}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
                            <div>
                              <p className="text-xs text-gray-500">Invested</p>
                              <p className="text-sm text-gray-800">{investment.invested}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Current Value</p>
                              <p className="text-sm text-gray-800">{investment.currentValue}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">ROI</p>
                              <p className={`text-sm ${investment.roi.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                                {investment.roi}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Shares</p>
                              <p className="text-sm text-gray-800">{investment.shares}</p>
                            </div>
                          </div>

                          <div className="mt-3 text-xs text-gray-500">
                            Invested on: {investment.investedDate}
                          </div>
                        </div>
                      </div>
                    </GlassyCard>
                  ))}
                </TabsContent>

                <TabsContent value="performing" className="space-y-4">
                  {investments.filter(inv => inv.status === 'Performing' || inv.status === 'Excellent').map((investment, index) => (
                    <GlassyCard key={index} gradient="green" delay={index * 0.1} className="p-5 md:p-6">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="text-lg text-gray-800 mb-1">{investment.company}</h4>
                              <p className="text-sm text-gray-600">{investment.sector}</p>
                            </div>
                            <Badge className="bg-green-500 text-white">
                              {investment.status}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-2 gap-3 mt-4">
                            <div>
                              <p className="text-xs text-gray-500">Current Value</p>
                              <p className="text-sm text-gray-800">{investment.currentValue}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">ROI</p>
                              <p className="text-sm text-green-600">{investment.roi}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </GlassyCard>
                  ))}
                </TabsContent>

                <TabsContent value="stable" className="space-y-4">
                  {investments.filter(inv => inv.status === 'Stable').map((investment, index) => (
                    <GlassyCard key={index} gradient="blue" delay={index * 0.1} className="p-5 md:p-6">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="text-lg text-gray-800 mb-1">{investment.company}</h4>
                              <p className="text-sm text-gray-600">{investment.sector}</p>
                            </div>
                            <Badge className="bg-blue-500 text-white">
                              {investment.status}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-2 gap-3 mt-4">
                            <div>
                              <p className="text-xs text-gray-500">Current Value</p>
                              <p className="text-sm text-gray-800">{investment.currentValue}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">ROI</p>
                              <p className="text-sm text-green-600">{investment.roi}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </GlassyCard>
                  ))}
                </TabsContent>

                <TabsContent value="watch" className="space-y-4">
                  {investments.filter(inv => inv.status === 'Watch').map((investment, index) => (
                    <GlassyCard key={index} gradient="orange" delay={index * 0.1} className="p-5 md:p-6">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="text-lg text-gray-800 mb-1">{investment.company}</h4>
                              <p className="text-sm text-gray-600">{investment.sector}</p>
                            </div>
                            <Badge className="bg-orange-500 text-white">
                              {investment.status}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-2 gap-3 mt-4">
                            <div>
                              <p className="text-xs text-gray-500">Current Value</p>
                              <p className="text-sm text-gray-800">{investment.currentValue}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">ROI</p>
                              <p className="text-sm text-red-600">{investment.roi}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </GlassyCard>
                  ))}
                </TabsContent>
              </Tabs>

              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                <GlassyCard gradient="purple" className="p-6">
                  <h3 className="mb-1 text-lg text-gray-800">Illustrative Opportunities</h3>
                  <p className="mb-4 text-sm text-gray-600">Sample opportunities for demo purposes; these are not live securities or investment offers.</p>
                  <div className="space-y-3">
                    {investorOpportunitySeed.map((opportunity) => {
                      const registered = interests.some((interest) => interest.opportunityId === opportunity.id);
                      return (
                        <div key={opportunity.id} className="rounded-xl border border-white/50 bg-white/60 p-4">
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <h4 className="font-semibold text-gray-800">{opportunity.company}</h4>
                              <p className="text-sm text-gray-600">{opportunity.sector} · {opportunity.stage}</p>
                            </div>
                            <Badge variant="outline">{opportunity.indicativeRange}</Badge>
                          </div>
                          <p className="my-3 text-sm text-gray-600">{opportunity.summary}</p>
                          <Button size="sm" variant="outline" disabled={registered || interestsLoading} onClick={() => handleRegisterInterest(opportunity)}>
                            {registered ? 'Interest registered' : 'Register interest'}
                          </Button>
                        </div>
                      );
                    })}
                  </div>
                </GlassyCard>
                <GlassyCard gradient="blue" className="p-6">
                  <h3 className="mb-1 text-lg text-gray-800">Your Requests</h3>
                  <p className="mb-4 text-sm text-gray-600">Requests persist in this browser and are not sent to an investor-relations system.</p>
                  <div className="space-y-3">
                    {meetingsLoading ? <p className="text-sm text-gray-600">Loading saved requests…</p> : meetingRequests.length === 0 ? (
                      <p className="rounded-lg border border-dashed p-6 text-center text-sm text-gray-600">No meeting requests yet.</p>
                    ) : meetingRequests.map((request) => (
                      <div key={request.id} className="flex items-center justify-between gap-3 rounded-lg border border-white/50 bg-white/60 p-4">
                        <div><p className="font-medium text-gray-800">{request.preferredDate} · {request.preferredTime}</p><p className="text-sm text-gray-600">{request.notes || 'Investor relations meeting request'}</p></div>
                        <Badge variant="secondary">{request.status}</Badge>
                      </div>
                    ))}
                    {interests.map((interest) => (
                      <div key={interest.id} className="flex items-center justify-between gap-3 rounded-lg border border-white/50 bg-white/60 p-4">
                        <p className="font-medium text-gray-800">{interest.company}</p><Badge variant="secondary">{interest.status}</Badge>
                      </div>
                    ))}
                  </div>
                </GlassyCard>
              </div>

              <Dialog open={meetingOpen} onOpenChange={setMeetingOpen}>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Request an investor-relations meeting</DialogTitle>
                    <DialogDescription>Save a preferred time locally for this demo. This does not book a calendar appointment.</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="space-y-2"><Label htmlFor="meeting-date">Preferred date</Label><Input id="meeting-date" type="date" min={new Date().toISOString().slice(0, 10)} value={meetingDate} onChange={(event) => setMeetingDate(event.target.value)} /></div>
                      <div className="space-y-2"><Label htmlFor="meeting-time">Preferred time</Label><Input id="meeting-time" type="time" value={meetingTime} onChange={(event) => setMeetingTime(event.target.value)} /></div>
                    </div>
                    <div className="space-y-2"><Label htmlFor="meeting-notes">Agenda (optional)</Label><Input id="meeting-notes" value={meetingNotes} onChange={(event) => setMeetingNotes(event.target.value)} placeholder="What would you like to discuss?" /></div>
                    <Button onClick={handleMeetingRequest} disabled={meetingsLoading}>Save meeting request</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Reports */}
            <GlassyCard gradient="purple" className="p-6">
              <h3 className="text-lg mb-4 text-gray-800 flex items-center gap-2">
                <FileText className="h-5 w-5 text-purple-600" />
                Recent Reports
              </h3>
              <div className="space-y-3">
                {recentReports.map((report, index) => (
                  <div key={index} className="bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-white/30 hover:bg-white/70 transition-colors cursor-pointer">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-sm text-gray-800 flex-1">{report.title}</h4>
                      {report.status === 'New' && (
                        <Badge className="bg-red-500 text-white text-xs">New</Badge>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mb-2">{report.type}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-gray-400">{report.date}</p>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-7 text-xs"
                        onClick={() => downloadDemoCsv(
                          `${report.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-sample.csv`,
                          ['Title', 'Date', 'Type', 'Status'],
                          [[report.title, report.date, report.type, report.status]],
                        )}
                      >
                        <Download className="h-3 w-3 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </GlassyCard>

            {/* Upcoming Events */}
            <GlassyCard gradient="blue" className="p-6">
              <h3 className="text-lg mb-4 text-gray-800 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-blue-600" />
                Upcoming Events
              </h3>
              <div className="space-y-3">
                {upcomingEvents.map((event, index) => (
                  <div key={index} className="bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-white/30">
                    <h4 className="text-sm text-gray-800 mb-2">{event.title}</h4>
                    <div className="space-y-1 text-xs text-gray-600">
                      <p className="flex items-center gap-2">
                        <Calendar className="h-3 w-3" />
                        {event.date} at {event.time}
                      </p>
                      <Badge variant="outline" className="text-xs border-blue-300">
                        {event.type}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </GlassyCard>

            {/* Quick Actions */}
            <GlassyCard gradient="green" className="p-6">
              <h3 className="text-lg mb-4 text-gray-800">Quick Actions</h3>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start border-purple-300 text-sm" size="sm" onClick={() => downloadPortfolio('rudrants-investor-statement-sample.csv')}>
                  <FileText className="h-4 w-4 mr-2" />
                  View Statements
                </Button>
                <Button variant="outline" className="w-full justify-start border-purple-300 text-sm" size="sm" onClick={() => downloadPortfolio('rudrants-portfolio-analysis-sample.csv')}>
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Portfolio Analysis
                </Button>
                <Button variant="outline" className="w-full justify-start border-purple-300 text-sm" size="sm" onClick={() => downloadDemoCsv(
                  'rudrants-investor-tax-summary-sample.csv',
                  ['Tax year', 'Document', 'Status', 'Data note'],
                  [['2026', 'Investor distribution summary', 'Illustrative', 'Sample data only; not a tax document']],
                )}>
                  <Download className="h-4 w-4 mr-2" />
                  Tax Documents
                </Button>
              </div>
            </GlassyCard>
          </div>
        </div>
      </div>
    </div>
  );
}
