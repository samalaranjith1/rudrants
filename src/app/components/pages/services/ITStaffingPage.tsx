import { CheckCircle, ArrowRight, Users, Clock, DollarSign, Award, Target, TrendingUp, Briefcase, GraduationCap } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent } from '../../ui/card';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../ui/accordion';

interface ITStaffingPageProps {
  onNavigate: (page: string) => void;
}

export function ITStaffingPage({ onNavigate }: ITStaffingPageProps) {
  const staffingModels = [
    {
      icon: Clock,
      title: 'Contract Staffing',
      description: 'Flexible short-term and project-based resources',
      benefits: [
        'Immediate availability',
        'Flexible duration',
        'No long-term commitment',
        'Easy scaling',
      ],
      idealFor: 'Short-term projects, seasonal peaks, specific expertise',
    },
    {
      icon: Briefcase,
      title: 'Contract-to-Hire',
      description: 'Try before you commit to permanent hiring',
      benefits: [
        'Evaluate fit before hiring',
        'Reduced hiring risk',
        'Faster onboarding',
        'Smooth transition',
      ],
      idealFor: 'Critical roles, culture fit verification, skill validation',
    },
    {
      icon: Users,
      title: 'Permanent Placement',
      description: 'Full-time talent for long-term positions',
      benefits: [
        'Vetted candidates',
        'Cultural alignment',
        'Reduced time-to-hire',
        'Replacement guarantee',
      ],
      idealFor: 'Core team building, leadership roles, strategic positions',
    },
    {
      icon: Target,
      title: 'Staff Augmentation',
      description: 'Extend your team with specialized skills',
      benefits: [
        'On-demand expertise',
        'Quick ramp-up',
        'Cost-effective',
        'Full control',
      ],
      idealFor: 'Skill gaps, capacity planning, technology transitions',
    },
  ];

  const skillCategories = [
    {
      category: 'Software Development',
      roles: [
        'Full Stack Developers',
        'Frontend Developers (React, Angular, Vue)',
        'Backend Developers (Node.js, Python, Java)',
        'Mobile Developers (iOS, Android, React Native)',
        '.NET Developers',
        'PHP/Laravel Developers',
      ],
    },
    {
      category: 'Cloud & DevOps',
      roles: [
        'AWS Architects & Engineers',
        'Azure Cloud Engineers',
        'GCP Specialists',
        'DevOps Engineers',
        'Site Reliability Engineers (SRE)',
        'Infrastructure Engineers',
      ],
    },
    {
      category: 'Data & Analytics',
      roles: [
        'Data Scientists',
        'Data Engineers',
        'Business Intelligence Analysts',
        'Machine Learning Engineers',
        'Big Data Specialists',
        'Analytics Consultants',
      ],
    },
    {
      category: 'Quality & Testing',
      roles: [
        'QA Engineers',
        'Automation Test Engineers',
        'Performance Test Engineers',
        'Security Test Engineers',
        'QA Managers',
      ],
    },
    {
      category: 'Design & UX',
      roles: [
        'UI/UX Designers',
        'Product Designers',
        'Visual Designers',
        'Interaction Designers',
        'Design System Specialists',
      ],
    },
    {
      category: 'Management & Leadership',
      roles: [
        'Project Managers (PMP)',
        'Scrum Masters',
        'Product Owners',
        'Technical Leads',
        'Engineering Managers',
        'CTOs & VPs Engineering',
      ],
    },
  ];

  const hiringProcess = [
    {
      step: 'Requirement Analysis',
      duration: '1-2 days',
      description: 'We understand your needs, culture, and project requirements in detail.',
      actions: ['Skills assessment', 'Budget discussion', 'Timeline planning', 'Cultural fit analysis'],
    },
    {
      step: 'Candidate Sourcing',
      duration: '3-5 days',
      description: 'Access our pre-vetted talent pool and active sourcing channels.',
      actions: ['Database search', 'Active recruiting', 'Referral network', 'Skill screening'],
    },
    {
      step: 'Screening & Vetting',
      duration: '2-3 days',
      description: 'Rigorous technical and cultural assessment of candidates.',
      actions: ['Technical interviews', 'Coding tests', 'Reference checks', 'Background verification'],
    },
    {
      step: 'Client Interviews',
      duration: '3-5 days',
      description: 'Present top candidates for your evaluation and selection.',
      actions: ['Candidate presentation', 'Interview coordination', 'Feedback collection', 'Offer negotiation'],
    },
    {
      step: 'Onboarding & Support',
      duration: 'Ongoing',
      description: 'Smooth integration and continuous support for hired resources.',
      actions: ['Documentation', 'System access', 'Team integration', 'Performance tracking'],
    },
  ];

  const benefits = [
    {
      icon: Clock,
      title: 'Faster Time-to-Hire',
      stat: '50% faster',
      description: 'Reduce hiring time from months to weeks with our ready talent pool',
    },
    {
      icon: DollarSign,
      title: 'Cost Savings',
      stat: 'Up to 40% savings',
      description: 'Lower recruitment costs and faster productivity ramp-up',
    },
    {
      icon: Award,
      title: 'Quality Talent',
      stat: '98% retention',
      description: 'Pre-vetted professionals with proven track records',
    },
    {
      icon: TrendingUp,
      title: 'Scalability',
      stat: 'Scale on demand',
      description: 'Quickly scale your team up or down based on project needs',
    },
  ];

  const engagementOptions = [
    {
      model: 'Hourly',
      description: 'Pay only for hours worked',
      rate: '$50 - $150/hour',
      bestFor: ['Short-term tasks', 'Consulting', 'Part-time support'],
      billing: 'Weekly or bi-weekly',
    },
    {
      model: 'Monthly',
      description: 'Dedicated resource, full-time',
      rate: '$8,000 - $20,000/month',
      bestFor: ['Ongoing projects', 'Team augmentation', 'Long-term needs'],
      billing: 'Monthly in advance',
      popular: true,
    },
    {
      model: 'Project-Based',
      description: 'Fixed scope and deliverables',
      rate: 'Custom quote',
      bestFor: ['Defined projects', 'Specific outcomes', 'Budget certainty'],
      billing: 'Milestone-based',
    },
  ];

  const successMetrics = [
    {
      metric: '5,000+',
      label: 'Professionals Placed',
      description: 'Across various technologies and industries',
    },
    {
      metric: '95%',
      label: 'Client Satisfaction',
      description: 'Based on post-placement surveys',
    },
    {
      metric: '72 hours',
      label: 'Average Time to Shortlist',
      description: 'First candidate presented within 3 days',
    },
    {
      metric: '90 days',
      label: 'Replacement Guarantee',
      description: 'Free replacement if candidate doesn\'t work out',
    },
  ];

  const industries = [
    'Technology & SaaS',
    'Financial Services',
    'Healthcare',
    'E-commerce & Retail',
    'Manufacturing',
    'Telecommunications',
    'Education',
    'Government',
  ];

  const faqs = [
    {
      question: 'How quickly can you provide candidates?',
      answer: 'We can typically provide the first set of qualified candidates within 3-5 business days. For urgent requirements, we offer 24-48 hour turnaround for initial candidates from our pre-vetted talent pool.',
    },
    {
      question: 'What is your vetting process?',
      answer: 'Our rigorous vetting includes technical skill assessment, coding tests, multiple interviews, reference checks, and background verification. Only the top 5% of applicants make it into our talent pool.',
    },
    {
      question: 'Do you offer replacement guarantees?',
      answer: 'Yes, we offer a 90-day replacement guarantee for permanent placements and contract-to-hire positions. If a candidate doesn\'t work out within this period, we provide a free replacement.',
    },
    {
      question: 'Can I hire the contractor permanently?',
      answer: 'Absolutely! We offer contract-to-hire options where you can convert contractors to permanent employees. We\'ll discuss the conversion fee and terms upfront.',
    },
    {
      question: 'What locations do you serve?',
      answer: 'We provide both onsite and remote staffing solutions across the United States, Canada, Europe, and can also provide offshore teams from our global delivery centers in India, Eastern Europe, and Latin America.',
    },
    {
      question: 'How do you ensure quality and productivity?',
      answer: 'We provide regular performance reports, conduct quarterly reviews, and maintain open communication channels. Our account managers work closely with you to ensure the resources meet your expectations.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                <span className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  IT Staffing & Dedicated Development Teams
                </span>
              </div>
              <h1 className="mb-6">
                Access Top Tech Talent On Demand
              </h1>
              <p className="text-cyan-100 mb-8 text-lg">
                Scale your development team with pre-vetted professionals. From contract staffing to permanent placement, we deliver the right talent at the right time.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button
                  onClick={() => onNavigate('client-onboarding')}
                  className="bg-white text-emerald-600 hover:bg-cyan-50"
                  size="lg"
                >
                  Find Talent Now <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  onClick={() => onNavigate('contact')}
                  variant="outline"
                  className="border-white bg-transparent text-white hover:bg-white/10"
                  size="lg"
                >
                  Submit Job Request
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-6">
                {successMetrics.slice(0, 2).map((item, index) => (
                  <div key={index}>
                    <div className="text-3xl font-bold mb-1">{item.metric}</div>
                    <div className="text-sm text-cyan-200">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden lg:block">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdCUyMHRlYW0lMjBoaXJpbmd8ZW58MXx8fHwxNzYxOTkxNzYxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="IT staffing"
                className="rounded-lg shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Staffing Models */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Flexible Staffing Solutions</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Choose the engagement model that best fits your business needs
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {staffingModels.map((model, index) => {
              const Icon = model.icon;
              return (
                <Card key={index} className="border-2 hover:border-emerald-300 hover:shadow-xl transition-all">
                  <CardContent className="p-8">
                    <div className="bg-emerald-100 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                      <Icon className="h-7 w-7 text-emerald-600" />
                    </div>
                    <h3 className="mb-3">{model.title}</h3>
                    <p className="text-gray-600 mb-6">{model.description}</p>
                    
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-gray-700 mb-3">Key Benefits:</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {model.benefits.map((benefit, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">Ideal For:</h4>
                      <p className="text-sm text-gray-600">{model.idealFor}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Skills & Roles */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Roles We Staff</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Access expertise across 100+ technology skills and specializations
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <GraduationCap className="h-5 w-5 text-emerald-600" />
                    <h3 className="text-emerald-600">{category.category}</h3>
                  </div>
                  <ul className="space-y-2">
                    {category.roles.map((role, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="h-1.5 w-1.5 bg-emerald-600 rounded-full mt-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{role}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Our Hiring Process</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Streamlined process to get you the right talent quickly
            </p>
          </div>
          <div className="space-y-6">
            {hiringProcess.map((step, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-5 gap-6">
                    <div className="md:col-span-2">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="bg-emerald-100 text-emerald-700 w-10 h-10 rounded-full flex items-center justify-center font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <h3>{step.step}</h3>
                          <span className="text-sm text-gray-500">{step.duration}</span>
                        </div>
                      </div>
                      <p className="text-gray-600 mt-3">{step.description}</p>
                    </div>
                    <div className="md:col-span-3">
                      <div className="grid sm:grid-cols-2 gap-3">
                        {step.actions.map((action, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-1" />
                            <span className="text-sm text-gray-700">{action}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Why Choose Our Staffing Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Measurable benefits that impact your bottom line
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} className="text-center">
                  <CardContent className="p-8">
                    <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Icon className="h-8 w-8 text-emerald-600" />
                    </div>
                    <div className="text-3xl font-bold text-emerald-600 mb-2">{benefit.stat}</div>
                    <h3 className="mb-3">{benefit.title}</h3>
                    <p className="text-gray-600">{benefit.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Engagement & Pricing Models</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Flexible pricing options to match your budget and project needs
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {engagementOptions.map((option, index) => (
              <Card
                key={index}
                className={`relative ${
                  option.popular ? 'border-2 border-emerald-600 shadow-xl' : ''
                }`}
              >
                {option.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-emerald-600 text-white px-4 py-1 rounded-full text-sm">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardContent className="p-8">
                  <h3 className="mb-2">{option.model}</h3>
                  <p className="text-gray-600 mb-4">{option.description}</p>
                  <div className="text-2xl font-bold text-emerald-600 mb-6">{option.rate}</div>
                  
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Best For:</h4>
                    <ul className="space-y-2">
                      {option.bestFor.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="text-sm text-gray-500">
                    Billing: {option.billing}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Industries We Serve</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Deep domain expertise across multiple verticals
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 hover:border-emerald-300 rounded-lg p-6 text-center hover:shadow-md transition-all"
              >
                <span className="text-gray-700 font-medium">{industry}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-20 bg-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Our Track Record</h2>
            <p className="text-emerald-100 max-w-2xl mx-auto">
              Numbers that speak to our commitment and quality
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {successMetrics.map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold mb-3">{item.metric}</div>
                <div className="text-xl mb-2">{item.label}</div>
                <p className="text-emerald-200">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600">
              Common questions about our IT staffing services
            </p>
          </div>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-gray-50 border rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline">
                  <span className="font-semibold">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6">Ready to Build Your Dream Team?</h2>
          <p className="mb-8 text-cyan-100 text-lg">
            Let us help you find the perfect talent to accelerate your projects
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => onNavigate('client-onboarding')}
              className="bg-white text-emerald-600 hover:bg-cyan-50"
              size="lg"
            >
              Submit Your Requirement <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              onClick={() => onNavigate('contact')}
              variant="outline"
              className="border-white bg-transparent text-white hover:bg-white/10"
              size="lg"
            >
              Talk to a Recruiter
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
