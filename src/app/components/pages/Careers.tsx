import { useState } from 'react';
import { Search, MapPin, Briefcase, Clock, ArrowRight, Heart, TrendingUp, Award, Users } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { SampleContentNotice } from '../SampleContentNotice';

interface CareersProps {
  onNavigate: (page: string) => void;
}

export function Careers({ onNavigate }: CareersProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');

  const benefits = [
    {
      icon: Heart,
      title: 'Health & Wellness',
      description: 'Comprehensive health insurance, mental health support, and wellness programs',
    },
    {
      icon: TrendingUp,
      title: 'Career Growth',
      description: 'Continuous learning opportunities, certifications, and clear career progression paths',
    },
    {
      icon: Award,
      title: 'Competitive Compensation',
      description: 'Market-leading salaries, performance bonuses, and equity options',
    },
    {
      icon: Users,
      title: 'Work-Life Balance',
      description: 'Flexible working hours, remote work options, and generous PTO',
    },
  ];

  const jobs = [
    {
      id: 1,
      title: 'Senior Cloud Architect',
      department: 'Engineering',
      location: 'San Francisco, CA',
      type: 'Full-time',
      experience: '5+ years',
    },
    {
      id: 2,
      title: 'Data Scientist',
      department: 'Data & Analytics',
      location: 'New York, NY',
      type: 'Full-time',
      experience: '3-5 years',
    },
    {
      id: 3,
      title: 'Cybersecurity Consultant',
      department: 'Security',
      location: 'Remote',
      type: 'Full-time',
      experience: '4+ years',
    },
    {
      id: 4,
      title: 'AI/ML Engineer',
      department: 'Engineering',
      location: 'London, UK',
      type: 'Full-time',
      experience: '3+ years',
    },
    {
      id: 5,
      title: 'Product Manager',
      department: 'Product',
      location: 'San Francisco, CA',
      type: 'Full-time',
      experience: '5+ years',
    },
    {
      id: 6,
      title: 'DevOps Engineer',
      department: 'Engineering',
      location: 'Singapore',
      type: 'Full-time',
      experience: '3-5 years',
    },
    {
      id: 7,
      title: 'Business Analyst',
      department: 'Consulting',
      location: 'Remote',
      type: 'Full-time',
      experience: '2-4 years',
    },
    {
      id: 8,
      title: 'UX/UI Designer',
      department: 'Design',
      location: 'New York, NY',
      type: 'Full-time',
      experience: '3+ years',
    },
  ];

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = locationFilter === 'all' || job.location.includes(locationFilter);
    const matchesDepartment = departmentFilter === 'all' || job.department === departmentFilter;
    
    return matchesSearch && matchesLocation && matchesDepartment;
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-6">Build Your Career at Rudrants</h1>
          <p className="text-blue-100 max-w-2xl mx-auto mb-8">
            Join a team of passionate innovators shaping the future of technology. We're looking for talented individuals who want to make an impact.
          </p>
          <div className="flex justify-center gap-4">
            <div className="bg-white/10 backdrop-blur px-6 py-3 rounded-lg">
              <div className="text-blue-100">10,000+</div>
              <p>Team Members</p>
            </div>
            <div className="bg-white/10 backdrop-blur px-6 py-3 rounded-lg">
              <div className="text-blue-100">50+</div>
              <p>Countries</p>
            </div>
            <div className="bg-white/10 backdrop-blur px-6 py-3 rounded-lg">
              <div className="text-blue-100">100+</div>
              <p>Open Positions</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <SampleContentNotice>
          Job listings, vacancy counts, and benefits are sample content, not live openings or offers.
        </SampleContentNotice>
      </div>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Why Join Rudrants?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We invest in our people and provide an environment where you can thrive
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index}>
                  <CardContent className="p-6 text-center">
                    <Icon className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h3 className="mb-3">{benefit.title}</h3>
                    <p className="text-gray-600">{benefit.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Open Positions</h2>
            <p className="text-gray-600">Sample roles only; these are not live vacancies.</p>
          </div>

          {/* Search and Filters */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="md:col-span-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search jobs..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div>
                  <Select value={locationFilter} onValueChange={setLocationFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Locations" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Locations</SelectItem>
                      <SelectItem value="San Francisco">San Francisco</SelectItem>
                      <SelectItem value="New York">New York</SelectItem>
                      <SelectItem value="London">London</SelectItem>
                      <SelectItem value="Singapore">Singapore</SelectItem>
                      <SelectItem value="Remote">Remote</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Departments" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Departments</SelectItem>
                      <SelectItem value="Engineering">Engineering</SelectItem>
                      <SelectItem value="Data & Analytics">Data & Analytics</SelectItem>
                      <SelectItem value="Security">Security</SelectItem>
                      <SelectItem value="Product">Product</SelectItem>
                      <SelectItem value="Consulting">Consulting</SelectItem>
                      <SelectItem value="Design">Design</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Job Cards */}
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <Card key={job.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="mb-2">{job.title}</h3>
                      <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Briefcase className="h-4 w-4 mr-1" />
                          {job.department}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {job.location}
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {job.type}
                        </div>
                      </div>
                      <div className="mt-3">
                        <Badge variant="secondary">{job.experience}</Badge>
                      </div>
                    </div>
                    <Button
                      onClick={() => onNavigate('jobseeker-portal-login')}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      Apply in Job Seeker Portal <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600">No positions found matching your criteria</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6">Don't See the Right Role?</h2>
          <p className="mb-8 text-blue-100">
            Sign in to the Job Seeker Portal to search roles, save positions, and track your applications.
          </p>
          <Button
            onClick={() => onNavigate('jobseeker-portal-login')}
            className="bg-white text-blue-600 hover:bg-blue-50"
            size="lg"
          >
            Open Job Seeker Portal
          </Button>
        </div>
      </section>
    </div>
  );
}
