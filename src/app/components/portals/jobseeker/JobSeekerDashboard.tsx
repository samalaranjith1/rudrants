import { useState } from 'react';
import { LogOut, Briefcase, FileText, Building2, BookOpen, Award, Mail, User, Bell, Search, MapPin, DollarSign, Clock, Heart, TrendingUp, Users } from 'lucide-react';
import { Button } from '../../ui/button';
import { GlassyCard } from '../../ui/glassy-card';
import { motion } from 'motion/react';
import { Badge } from '../../ui/badge';
import { Input } from '../../ui/input';
import { notifyDemoAction } from '../portalDemo';
import { toast } from 'sonner@2.0.3';

interface JobSeekerDashboardProps {
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function JobSeekerDashboard({ onNavigate, onLogout }: JobSeekerDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [savedJobs, setSavedJobs] = useState<Set<string>>(new Set());
  const [appliedJobIds, setAppliedJobIds] = useState<Set<string>>(new Set());

  const stats = [
    { label: 'Applications', value: String(12 + appliedJobIds.size), icon: FileText, color: 'blue' as const, change: '+3' },
    { label: 'Interviews', value: '4', icon: Users, color: 'green' as const, change: '+2' },
    { label: 'Saved Jobs', value: String(28 + savedJobs.size), icon: Heart, color: 'purple' as const, change: '+5' },
    { label: 'Profile Views', value: '156', icon: TrendingUp, color: 'orange' as const, change: '+12' },
  ];

  const recommendedJobs = [
    {
      title: 'Senior Full Stack Developer',
      company: 'TechCorp Inc.',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$120k - $180k',
      match: '95%',
      postedDays: 2,
      skills: ['React', 'Node.js', 'TypeScript', 'AWS'],
    },
    {
      title: 'Frontend Engineer',
      company: 'Innovate Solutions',
      location: 'Remote',
      type: 'Full-time',
      salary: '$100k - $150k',
      match: '92%',
      postedDays: 1,
      skills: ['React', 'Vue.js', 'CSS', 'JavaScript'],
    },
    {
      title: 'DevOps Engineer',
      company: 'Cloud Systems Ltd',
      location: 'New York, NY',
      type: 'Contract',
      salary: '$90k - $140k',
      match: '88%',
      postedDays: 5,
      skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD'],
    },
  ];

  const [applications, setApplications] = useState([
    {
      company: 'Rudrants - Software Tech Solutions',
      position: 'React Developer',
      status: 'Interview Scheduled',
      date: '2024-01-15',
      stage: 'Technical Round',
      statusColor: 'green' as const,
    },
    {
      company: 'Digital Innovations',
      position: 'Full Stack Engineer',
      status: 'Under Review',
      date: '2024-01-12',
      stage: 'HR Screening',
      statusColor: 'blue' as const,
    },
    {
      company: 'StartupHub',
      position: 'Frontend Developer',
      status: 'Application Sent',
      date: '2024-01-10',
      stage: 'Pending',
      statusColor: 'orange' as const,
    },
  ]);

  const upcomingInterviews = [
    {
      company: 'Rudrants - Software Tech Solutions',
      position: 'React Developer',
      date: '2024-01-20',
      time: '10:00 AM',
      type: 'Technical Interview',
      interviewer: 'John Doe - Tech Lead',
    },
    {
      company: 'Cloud Systems',
      position: 'DevOps Engineer',
      date: '2024-01-22',
      time: '2:00 PM',
      type: 'HR Round',
      interviewer: 'Sarah Smith - HR Manager',
    },
  ];

  const filteredJobs = recommendedJobs.filter((job) => {
    const query = searchQuery.trim().toLowerCase();
    const location = locationQuery.trim().toLowerCase();
    const matchesQuery = !query || `${job.title} ${job.company} ${job.skills.join(' ')}`.toLowerCase().includes(query);
    const matchesLocation = !location || job.location.toLowerCase().includes(location);
    return matchesQuery && matchesLocation;
  });

  const toggleSavedJob = (jobKey: string) => {
    setSavedJobs((current) => {
      const next = new Set(current);
      if (next.has(jobKey)) {
        next.delete(jobKey);
      } else {
        next.add(jobKey);
      }
      return next;
    });
  };

  const handleApply = (job: (typeof recommendedJobs)[number]) => {
    const jobKey = `${job.title}|${job.company}`;
    if (appliedJobIds.has(jobKey)) {
      return;
    }

    setAppliedJobIds((current) => new Set(current).add(jobKey));
    setApplications((current) => [
      {
        company: job.company,
        position: job.title,
        status: 'Demo preview',
        date: new Date().toISOString().slice(0, 10),
        stage: 'Not submitted',
        statusColor: 'orange' as const,
      },
      ...current,
    ]);
    toast.info('Demo only: application preview added to this page session. It was not sent or saved.');
  };

  const handleLogout = () => {
    onLogout();
    onNavigate('home');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 via-orange-700 to-red-700 text-white shadow-lg sticky top-0 z-40 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center gap-3">
              <div className="bg-white/10 backdrop-blur-md p-2 rounded-lg border border-white/20">
                <Briefcase className="h-6 w-6 md:h-8 md:w-8" />
              </div>
              <div>
                <h1 className="text-lg md:text-xl">Career Portal</h1>
                <p className="text-xs md:text-sm text-orange-100">Find Your Dream Job</p>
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
          <GlassyCard gradient="orange" className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="text-2xl md:text-3xl mb-2 text-gray-800">Welcome back, Alex!</h2>
                <p className="text-gray-600">You have 3 new job matches and 2 upcoming interviews</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 shadow-lg" onClick={() => notifyDemoAction('Profile editing')}>
                  <User className="h-4 w-4 mr-2" />
                  Complete Profile
                </Button>
                <Button variant="outline" className="border-orange-300" onClick={() => notifyDemoAction('Resume upload')}>
                  <FileText className="h-4 w-4 mr-2" />
                  Update Resume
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

        {/* Search Section */}
        <GlassyCard gradient="neutral" className="p-6 md:p-8 mb-8">
          <h3 className="text-xl mb-4 text-gray-800">Search Jobs</h3>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Job title, keywords, or company"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search jobs by title, keyword, or company"
                className="pl-10 bg-white/50 border-gray-200"
              />
            </div>
            <div className="flex-1 relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                placeholder="City, state, or remote"
                value={locationQuery}
                onChange={(e) => setLocationQuery(e.target.value)}
                aria-label="Filter jobs by location"
                className="pl-10 bg-white/50 border-gray-200"
              />
            </div>
            <Button
              onClick={() => document.getElementById('job-search-results')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 shadow-lg md:w-auto w-full"
            >
              <Search className="h-4 w-4 mr-2" />
              Search Jobs
            </Button>
          </div>
        </GlassyCard>

        <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
          {/* Main Content - 2 columns */}
          <div className="lg:col-span-2 space-y-6 md:space-y-8">
            {/* Recommended Jobs */}
            <div>
              <div id="job-search-results" className="flex items-center justify-between mb-4">
                <h3 className="text-xl text-gray-800">Recommended For You</h3>
                <Button variant="ghost" className="text-orange-600 hover:text-orange-700" onClick={() => notifyDemoAction('Additional job listings')}>
                  View All
                </Button>
              </div>
              <div className="space-y-4">
                {filteredJobs.map((job, index) => (
                  <GlassyCard key={index} gradient="blue" delay={index * 0.1} className="p-5 md:p-6">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                      <div className="flex-1">
                        <div className="flex items-start gap-3 mb-2">
                          <div className="bg-gradient-to-br from-orange-500 to-red-600 p-3 rounded-xl shadow-lg flex-shrink-0">
                            <Building2 className="h-5 w-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-lg text-gray-800 mb-1">{job.title}</h4>
                            <p className="text-gray-600">{job.company}</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2 mb-3">
                          <Badge variant="outline" className="border-orange-300">
                            <MapPin className="h-3 w-3 mr-1" />
                            {job.location}
                          </Badge>
                          <Badge variant="outline" className="border-blue-300">
                            <Clock className="h-3 w-3 mr-1" />
                            {job.type}
                          </Badge>
                          <Badge variant="outline" className="border-green-300">
                            <DollarSign className="h-3 w-3 mr-1" />
                            {job.salary}
                          </Badge>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {job.skills.map((skill, i) => (
                            <Badge key={i} className="bg-orange-100 text-orange-700 border-orange-200">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 md:items-end">
                        <Badge className="bg-green-500 text-white">{job.match} Match</Badge>
                        <p className="text-sm text-gray-500">{job.postedDays}d ago</p>
                        <div className="flex gap-2 mt-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-orange-300"
                            aria-label={`${savedJobs.has(`${job.title}|${job.company}`) ? 'Unsave' : 'Save'} ${job.title}`}
                            aria-pressed={savedJobs.has(`${job.title}|${job.company}`)}
                            onClick={() => toggleSavedJob(`${job.title}|${job.company}`)}
                          >
                            <Heart className={`h-4 w-4 ${savedJobs.has(`${job.title}|${job.company}`) ? 'fill-current text-red-500' : ''}`} />
                          </Button>
                          <Button
                            size="sm"
                            disabled={appliedJobIds.has(`${job.title}|${job.company}`)}
                            onClick={() => handleApply(job)}
                            className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700"
                          >
                            {appliedJobIds.has(`${job.title}|${job.company}`) ? 'Preview Added' : 'Apply Preview'}
                          </Button>
                        </div>
                        {filteredJobs.length === 0 && (
                          <p className="rounded-lg border border-dashed border-orange-300 p-6 text-center text-gray-600">
                            No sample jobs match those search filters.
                          </p>
                        )}
                      </div>
                    </div>
                  </GlassyCard>
                ))}
              </div>
            </div>

            {/* Recent Applications */}
            <div>
              <h3 className="text-xl mb-4 text-gray-800">Recent Applications</h3>
              <div className="space-y-3">
                {applications.map((app, index) => (
                  <GlassyCard key={index} gradient="purple" delay={index * 0.1} className="p-5">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="flex-1">
                        <h4 className="text-gray-800 mb-1">{app.position}</h4>
                        <p className="text-sm text-gray-600">{app.company}</p>
                      </div>
                      <div className="flex flex-col sm:items-end gap-2">
                        <Badge className={`bg-${app.statusColor}-500 text-white`}>
                          {app.status}
                        </Badge>
                        <p className="text-xs text-gray-500">{app.stage}</p>
                        <p className="text-xs text-gray-400">Applied: {app.date}</p>
                      </div>
                    </div>
                  </GlassyCard>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Interviews */}
            <GlassyCard gradient="green" className="p-6">
              <h3 className="text-lg mb-4 text-gray-800 flex items-center gap-2">
                <Award className="h-5 w-5 text-green-600" />
                Upcoming Interviews
              </h3>
              <div className="space-y-4">
                {upcomingInterviews.map((interview, index) => (
                  <div key={index} className="bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-white/30">
                    <div className="flex items-start gap-3 mb-2">
                      <div className="bg-gradient-to-br from-green-500 to-green-600 p-2 rounded-lg">
                        <Building2 className="h-4 w-4 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm text-gray-800 mb-1">{interview.position}</h4>
                        <p className="text-xs text-gray-600">{interview.company}</p>
                      </div>
                    </div>
                    <div className="space-y-1 text-xs text-gray-600 ml-11">
                      <p className="flex items-center gap-2">
                        <Clock className="h-3 w-3" />
                        {interview.date} at {interview.time}
                      </p>
                      <p className="font-medium text-green-700">{interview.type}</p>
                      <p>{interview.interviewer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassyCard>

            {/* Profile Completion */}
            <GlassyCard gradient="orange" className="p-6">
              <h3 className="text-lg mb-4 text-gray-800">Profile Strength</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Completion</span>
                    <span className="text-orange-600">75%</span>
                  </div>
                  <div className="h-2 bg-white/50 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-orange-500 to-red-600 w-3/4 rounded-full"></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start border-orange-300 text-sm" size="sm" onClick={() => notifyDemoAction('Work experience editing')}>
                    <FileText className="h-4 w-4 mr-2" />
                    Add Work Experience
                  </Button>
                  <Button variant="outline" className="w-full justify-start border-orange-300 text-sm" size="sm" onClick={() => notifyDemoAction('Education editing')}>
                    <BookOpen className="h-4 w-4 mr-2" />
                    Add Education
                  </Button>
                  <Button variant="outline" className="w-full justify-start border-orange-300 text-sm" size="sm" onClick={() => notifyDemoAction('Certification editing')}>
                    <Award className="h-4 w-4 mr-2" />
                    Add Certifications
                  </Button>
                </div>
              </div>
            </GlassyCard>
          </div>
        </div>
      </div>
    </div>
  );
}