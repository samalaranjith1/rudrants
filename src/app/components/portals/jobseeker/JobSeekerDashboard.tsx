import { useEffect, useState } from 'react';
import { LogOut, Briefcase, FileText, Building2, BookOpen, Award, Mail, User, Search, MapPin, DollarSign, Clock, Heart, TrendingUp, Users } from 'lucide-react';
import { Button } from '../../ui/button';
import { GlassyCard } from '../../ui/glassy-card';
import { motion } from 'motion/react';
import { Badge } from '../../ui/badge';
import { Input } from '../../ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../ui/dialog';
import { Label } from '../../ui/label';
import { toast } from 'sonner@2.0.3';
import { BrandLogo } from '../../BrandLogo';
import { listMyApplications, submitApplication, type ApplicationStatus, type JobApplication } from '../../../services/modules/recruitmentService';
import { DocumentUploadButton } from '../DocumentUploadButton';
import { usePortalCollection } from '../../../hooks/usePortalCollection';
import { jobSeekerProfileSeed, type JobSeekerProfile } from '../../../services/mocks/jobSeekerSeedData';
import { getSession } from '../../../services/modules/authService';
import { DemoResetButton } from '../DemoResetButton';
import { DemoNotificationCenter } from '../DemoNotificationCenter';

function applicationStatusColor(status: ApplicationStatus): 'green' | 'blue' | 'orange' | 'red' {
  if (status === 'Interview Scheduled' || status === 'Shortlisted' || status === 'Offer') {
    return 'green';
  }
  if (status === 'Under Review') {
    return 'blue';
  }
  return status === 'Rejected' ? 'red' : 'orange';
}

interface JobSeekerDashboardProps {
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function JobSeekerDashboard({ onNavigate, onLogout }: JobSeekerDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [profileSeed] = useState(() => jobSeekerProfileSeed.map((seed) => ({
    ...seed,
    name: getSession()?.displayName ?? seed.name,
  })));
  const { records: savedJobKeys, updateRecords: updateSavedJobs, isLoading: savedJobsLoading } = usePortalCollection<string>('jobseeker', 'saved-jobs', []);
  const { records: profileRecords, updateRecords: updateProfileRecords, isLoading: profileLoading } = usePortalCollection<JobSeekerProfile>('jobseeker', 'profile', profileSeed);
  const savedJobs = new Set(savedJobKeys);
  const [profile, setProfile] = useState(profileSeed[0]);
  const [editingSection, setEditingSection] = useState<'profile' | 'experience' | 'education' | 'certifications' | null>(null);
  const [profileName, setProfileName] = useState(profile.name);
  const [profileHeadline, setProfileHeadline] = useState(profile.headline);
  const [profileLocation, setProfileLocation] = useState(profile.location);
  const [profileItemTitle, setProfileItemTitle] = useState('');
  const [profileItemDetails, setProfileItemDetails] = useState('');
  const [appliedJobIds, setAppliedJobIds] = useState<Set<string>>(new Set());
  const [submittedApplications, setSubmittedApplications] = useState<JobApplication[]>([]);
  const [isLoadingApplications, setIsLoadingApplications] = useState(true);
  const [submittingJobKey, setSubmittingJobKey] = useState<string | null>(null);
  const [showAllJobs, setShowAllJobs] = useState(false);

  useEffect(() => {
    if (!profileLoading && profileRecords[0]) {
      setProfile(profileRecords[0]);
      setProfileName(profileRecords[0].name);
      setProfileHeadline(profileRecords[0].headline);
      setProfileLocation(profileRecords[0].location);
    }
  }, [profileLoading, profileRecords]);

  useEffect(() => {
    let active = true;
    listMyApplications()
      .then((response) => {
        if (!active) {
          return;
        }
        if (!response.success) {
          toast.error(response.message);
          return;
        }
        setSubmittedApplications(response.data);
        setAppliedJobIds(new Set(response.data.map((application) => `${application.jobTitle}|${application.company}`)));
      })
      .catch((error) => {
        if (active) {
          toast.error(error instanceof Error ? error.message : 'Unable to load your demo applications.');
        }
      })
      .finally(() => {
        if (active) {
          setIsLoadingApplications(false);
        }
      });

    return () => { active = false; };
  }, []);

  const stats = [
    { label: 'Applications', value: String(3 + submittedApplications.length), icon: FileText, color: 'blue' as const, change: '+3' },
    { label: 'Interviews', value: '4', icon: Users, color: 'green' as const, change: '+2' },
    { label: 'Saved Jobs', value: String(savedJobKeys.length), icon: Heart, color: 'purple' as const, change: '+5' },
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
    {
      title: 'Python Backend Engineer',
      company: 'Northstar Digital',
      location: 'Remote',
      type: 'Full-time',
      salary: '$110k - $160k',
      match: '86%',
      postedDays: 3,
      skills: ['Python', 'FastAPI', 'PostgreSQL', 'AWS'],
    },
    {
      title: 'Product Designer',
      company: 'Brightpath Studio',
      location: 'Austin, TX',
      type: 'Full-time',
      salary: '$95k - $135k',
      match: '82%',
      postedDays: 4,
      skills: ['Figma', 'Prototyping', 'Design Systems', 'Research'],
    },
    {
      title: 'QA Automation Engineer',
      company: 'QualityWorks',
      location: 'New York, NY',
      type: 'Contract',
      salary: '$85k - $125k',
      match: '79%',
      postedDays: 6,
      skills: ['Playwright', 'TypeScript', 'API Testing', 'CI/CD'],
    },
  ];

  const sampleApplications = [
    {
      company: 'Rudrants - Software Tech Solutions',
      position: 'React Developer',
      status: 'Interview Scheduled',
      date: '2026-12-19',
      stage: 'Technical Round',
      statusColor: 'green' as const,
    },
    {
      company: 'Digital Innovations',
      position: 'Full Stack Engineer',
      status: 'Under Review',
      date: '2026-12-15',
      stage: 'HR Screening',
      statusColor: 'blue' as const,
    },
    {
      company: 'StartupHub',
      position: 'Frontend Developer',
      status: 'Application Sent',
      date: '2026-12-11',
      stage: 'Pending',
      statusColor: 'orange' as const,
    },
  ];
  const applications = [
    ...submittedApplications.map((application) => ({
      company: application.company,
      position: application.jobTitle,
      status: application.status,
      date: application.appliedAt.slice(0, 10),
      stage: application.interviewAt ?? application.status,
      statusColor: applicationStatusColor(application.status),
    })),
    ...sampleApplications,
  ];

  const upcomingInterviews = [
    {
      company: 'Rudrants - Software Tech Solutions',
      position: 'React Developer',
      date: '2027-01-05',
      time: '10:00 AM',
      type: 'Technical Interview',
      interviewer: 'John Doe - Tech Lead',
    },
    {
      company: 'Cloud Systems',
      position: 'DevOps Engineer',
      date: '2027-01-08',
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
  const visibleJobs = showAllJobs || searchQuery.trim() || locationQuery.trim()
    ? filteredJobs
    : filteredJobs.slice(0, 3);
  const savedJobListings = recommendedJobs.filter((job) => savedJobs.has(`${job.title}|${job.company}`));

  const toggleSavedJob = async (jobKey: string) => {
    const saved = await updateSavedJobs((current) => (
      current.includes(jobKey) ? current.filter((key) => key !== jobKey) : [jobKey, ...current]
    ));
    if (saved) toast.success(savedJobs.has(jobKey) ? 'Job removed from your saved list.' : 'Job saved to your shortlist.');
  };

  const openProfileEditor = (section: typeof editingSection) => {
    setEditingSection(section);
    setProfileItemTitle('');
    setProfileItemDetails('');
    setProfileName(profile.name);
    setProfileHeadline(profile.headline);
    setProfileLocation(profile.location);
  };

  const handleSaveProfile = async () => {
    if (!profileName.trim() || !profileHeadline.trim() || !profileLocation.trim()) {
      toast.error('Complete the name, headline, and location fields.');
      return;
    }
    const nextProfile = { ...profile, name: profileName.trim(), headline: profileHeadline.trim(), location: profileLocation.trim() };
    const saved = await updateProfileRecords(() => [nextProfile]);
    if (!saved) return;
    setProfile(nextProfile);
    setEditingSection(null);
    toast.success('Profile saved in this browser.');
  };

  const handleAddProfileItem = async () => {
    if (!editingSection || editingSection === 'profile' || !profileItemTitle.trim()) {
      toast.error('Add a title for this profile section.');
      return;
    }
    const field = editingSection;
    const entry = profileItemDetails.trim()
      ? `${profileItemTitle.trim()} · ${profileItemDetails.trim()}`
      : profileItemTitle.trim();
    const nextProfile = { ...profile, [field]: [...profile[field], entry] };
    const saved = await updateProfileRecords(() => [nextProfile]);
    if (!saved) return;
    setProfile(nextProfile);
    setEditingSection(null);
    toast.success('Profile section saved in this browser.');
  };

  const handleApply = async (job: (typeof recommendedJobs)[number]) => {
    const jobKey = `${job.title}|${job.company}`;
    if (appliedJobIds.has(jobKey) || submittingJobKey) {
      return;
    }

    setSubmittingJobKey(jobKey);
    try {
      const response = await submitApplication({ jobTitle: job.title, company: job.company });
      if (!response.success) {
        toast.error(response.message);
        return;
      }
      setSubmittedApplications((current) => [response.data, ...current]);
      setAppliedJobIds((current) => new Set(current).add(jobKey));
      toast.success('Demo application submitted and shared with the HR portal on this browser.');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to submit the demo application.');
    } finally {
      setSubmittingJobKey(null);
    }
  };

  const handleLogout = () => {
    onLogout();
    onNavigate('home');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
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
                <p className="text-xs md:text-sm text-slate-600">Find Your Dream Job</p>
              </div>
            </div>
            <div className="flex items-center gap-2 md:gap-4">
              <DemoNotificationCenter portal="jobseeker" />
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
          <GlassyCard gradient="orange" className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="text-2xl md:text-3xl mb-2 text-gray-800">Welcome back, {profile.name}!</h2>
                <p className="text-gray-600">You have 3 new job matches and 2 upcoming interviews</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 shadow-lg" onClick={() => openProfileEditor('profile')}>
                  <User className="h-4 w-4 mr-2" />
                  Complete Profile
                </Button>
                <DocumentUploadButton portal="jobseeker" category="resume" className="border-orange-300">
                  <FileText className="h-4 w-4 mr-2" />
                  Update Resume
                </DocumentUploadButton>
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
                <Button
                  variant="ghost"
                  className="text-orange-600 hover:text-orange-700"
                  onClick={() => setShowAllJobs((current) => !current)}
                  aria-expanded={showAllJobs}
                >
                  {showAllJobs ? 'Show Recommended' : 'View All Jobs'}
                </Button>
              </div>
              <div className="space-y-4">
                {visibleJobs.map((job, index) => (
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
                            disabled={savedJobsLoading}
                          >
                            <Heart className={`h-4 w-4 ${savedJobs.has(`${job.title}|${job.company}`) ? 'fill-current text-red-500' : ''}`} />
                          </Button>
                          <Button
                            size="sm"
                            disabled={appliedJobIds.has(`${job.title}|${job.company}`) || submittingJobKey === `${job.title}|${job.company}`}
                            onClick={() => handleApply(job)}
                            className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700"
                          >
                            {appliedJobIds.has(`${job.title}|${job.company}`)
                              ? 'Applied'
                              : submittingJobKey === `${job.title}|${job.company}` ? 'Submitting...' : 'Apply'}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </GlassyCard>
                ))}
                {visibleJobs.length === 0 && (
                  <p className="rounded-lg border border-dashed border-orange-300 p-6 text-center text-gray-600">
                    No sample jobs match those search filters. Try a broader title or location.
                  </p>
                )}
              </div>
            </div>

            {/* Recent Applications */}
            <div>
              <h3 className="text-xl mb-4 text-gray-800">Recent Applications</h3>
              <div className="space-y-3">
                {isLoadingApplications && (
                  <p className="text-sm text-gray-600" role="status">Loading your saved demo applications...</p>
                )}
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

            <GlassyCard gradient="purple" className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg text-gray-800">Saved Jobs</h3>
                <Badge variant="secondary">{savedJobListings.length}</Badge>
              </div>
              {savedJobListings.length === 0 ? (
                <p className="rounded-lg border border-dashed p-5 text-sm text-gray-600">
                  Save a job from the recommendations to build your shortlist.
                </p>
              ) : (
                <div className="space-y-3">
                  {savedJobListings.map((job) => (
                    <div key={`${job.title}|${job.company}`} className="flex items-start justify-between gap-3 rounded-lg border p-3">
                      <div>
                        <p className="font-medium text-gray-800">{job.title}</p>
                        <p className="text-sm text-gray-600">{job.company} · {job.location}</p>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        aria-label={`Unsave ${job.title}`}
                        onClick={() => toggleSavedJob(`${job.title}|${job.company}`)}
                        disabled={savedJobsLoading}
                      >
                        Remove
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </GlassyCard>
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
                    <span className="text-orange-600">{Math.round((Number(Boolean(profile.name)) + Number(Boolean(profile.headline)) + Number(Boolean(profile.location)) + Number(profile.experience.length > 0) + Number(profile.education.length > 0) + Number(profile.certifications.length > 0)) / 6 * 100)}%</span>
                  </div>
                  <div className="h-2 bg-white/50 rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-orange-500 to-red-600" style={{ width: `${Math.round((Number(Boolean(profile.name)) + Number(Boolean(profile.headline)) + Number(Boolean(profile.location)) + Number(profile.experience.length > 0) + Number(profile.education.length > 0) + Number(profile.certifications.length > 0)) / 6 * 100)}%` }}></div>
                  </div>
                </div>
                <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-700">{profile.headline} · {profile.location}</p>
                    {profile.experience.map((item, index) => <p key={`experience-${index}`} className="text-xs text-gray-600">{item}</p>)}
                  <Button variant="outline" className="w-full justify-start border-orange-300 text-sm" size="sm" onClick={() => openProfileEditor('experience')}>
                    <FileText className="h-4 w-4 mr-2" />
                    Add Work Experience
                  </Button>
                    {profile.education.map((item, index) => <p key={`education-${index}`} className="text-xs text-gray-600">{item}</p>)}
                  <Button variant="outline" className="w-full justify-start border-orange-300 text-sm" size="sm" onClick={() => openProfileEditor('education')}>
                    <BookOpen className="h-4 w-4 mr-2" />
                    Add Education
                  </Button>
                    {profile.certifications.map((item, index) => <p key={`certification-${index}`} className="text-xs text-gray-600">{item}</p>)}
                  <Button variant="outline" className="w-full justify-start border-orange-300 text-sm" size="sm" onClick={() => openProfileEditor('certifications')}>
                    <Award className="h-4 w-4 mr-2" />
                    Add Certifications
                  </Button>
                </div>
              </div>
            </GlassyCard>
          </div>
        </div>
      </div>

      <Dialog open={editingSection !== null} onOpenChange={(open) => { if (!open) setEditingSection(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingSection === 'profile' ? 'Edit your profile' : `Add ${editingSection ?? 'profile'} details`}
            </DialogTitle>
            <DialogDescription>Changes are saved to this browser and appear in your Job Seeker Portal profile.</DialogDescription>
          </DialogHeader>
          {editingSection === 'profile' ? (
            <div className="space-y-4">
              <div className="space-y-2"><Label htmlFor="jobseeker-profile-name">Full name</Label><Input id="jobseeker-profile-name" value={profileName} onChange={(event) => setProfileName(event.target.value)} /></div>
              <div className="space-y-2"><Label htmlFor="jobseeker-profile-headline">Professional headline</Label><Input id="jobseeker-profile-headline" value={profileHeadline} onChange={(event) => setProfileHeadline(event.target.value)} /></div>
              <div className="space-y-2"><Label htmlFor="jobseeker-profile-location">Location</Label><Input id="jobseeker-profile-location" value={profileLocation} onChange={(event) => setProfileLocation(event.target.value)} /></div>
              <Button onClick={handleSaveProfile} disabled={profileLoading}>Save profile</Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2"><Label htmlFor="jobseeker-item-title">{editingSection === 'experience' ? 'Role and company' : editingSection === 'education' ? 'Degree or institution' : 'Certification'}</Label><Input id="jobseeker-item-title" value={profileItemTitle} onChange={(event) => setProfileItemTitle(event.target.value)} /></div>
              <div className="space-y-2"><Label htmlFor="jobseeker-item-details">Additional details</Label><Input id="jobseeker-item-details" value={profileItemDetails} onChange={(event) => setProfileItemDetails(event.target.value)} /></div>
              <Button onClick={handleAddProfileItem} disabled={profileLoading}>Save profile section</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}