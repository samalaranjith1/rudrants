import { CheckCircle, ArrowRight, Code, Smartphone, Zap, Shield, Search, LineChart, Globe, Users, Award, ChevronDown } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent } from '../../ui/card';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../ui/accordion';

interface WebsiteDevelopmentPageProps {
  onNavigate: (page: string) => void;
}

export function WebsiteDevelopmentPage({ onNavigate }: WebsiteDevelopmentPageProps) {
  const features = [
    {
      icon: Smartphone,
      title: 'Responsive Design',
      description: 'Mobile-first approach ensuring perfect display across all devices and screen sizes.',
    },
    {
      icon: Zap,
      title: 'Fast Performance',
      description: 'Optimized for speed with lazy loading, caching, and CDN integration.',
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'SSL encryption, security patches, and regular backups for peace of mind.',
    },
    {
      icon: Search,
      title: 'SEO Optimized',
      description: 'Built-in SEO best practices to rank higher in search engines.',
    },
    {
      icon: LineChart,
      title: 'Analytics Ready',
      description: 'Integrated analytics to track visitor behavior and conversions.',
    },
    {
      icon: Globe,
      title: 'Scalable Architecture',
      description: 'Built to grow with your business, from startup to enterprise.',
    },
  ];

  const technologies = [
    {
      category: 'Frontend',
      techs: ['React', 'Next.js', 'Vue.js', 'Angular', 'TypeScript', 'Tailwind CSS'],
    },
    {
      category: 'Backend',
      techs: ['Node.js', 'Python/Django', 'PHP/Laravel', 'Ruby on Rails', '.NET Core', 'Java/Spring'],
    },
    {
      category: 'CMS',
      techs: ['WordPress', 'Drupal', 'Contentful', 'Strapi', 'Sanity', 'Custom CMS'],
    },
    {
      category: 'E-commerce',
      techs: ['Shopify', 'WooCommerce', 'Magento', 'BigCommerce', 'Custom Solutions'],
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description: 'We understand your business goals, target audience, and create a comprehensive project roadmap.',
      deliverables: ['Project scope document', 'Wireframes', 'Technology recommendations', 'Timeline & budget'],
    },
    {
      step: '02',
      title: 'Design & Prototyping',
      description: 'Create stunning visual designs and interactive prototypes that align with your brand identity.',
      deliverables: ['UI/UX designs', 'Interactive prototypes', 'Design system', 'Brand guidelines'],
    },
    {
      step: '03',
      title: 'Development',
      description: 'Build your website using modern technologies with clean, maintainable code.',
      deliverables: ['Responsive frontend', 'Backend development', 'API integrations', 'Quality assurance'],
    },
    {
      step: '04',
      title: 'Testing & Launch',
      description: 'Comprehensive testing across devices and browsers before a smooth deployment.',
      deliverables: ['QA testing', 'Performance optimization', 'Security audit', 'Deployment & training'],
    },
    {
      step: '05',
      title: 'Support & Maintenance',
      description: 'Ongoing support to keep your website running smoothly and up-to-date.',
      deliverables: ['24/7 monitoring', 'Regular updates', 'Performance optimization', 'Technical support'],
    },
  ];

  const caseStudies = [
    {
      client: 'Global E-commerce Retailer',
      industry: 'Retail',
      challenge: 'Legacy website with poor mobile experience leading to 70% cart abandonment rate on mobile devices.',
      solution: 'Complete redesign with mobile-first approach, implementing Progressive Web App (PWA) technology and optimized checkout flow.',
      results: [
        '65% increase in mobile conversions',
        '40% faster page load times',
        '85% reduction in cart abandonment',
        '2.5x increase in mobile traffic',
      ],
      tech: ['React', 'Node.js', 'PWA', 'Stripe'],
    },
    {
      client: 'Financial Services Company',
      industry: 'Finance',
      challenge: 'Needed a secure, compliant website with complex data visualizations and client portal.',
      solution: 'Built a custom web application with advanced security features, interactive dashboards, and seamless third-party integrations.',
      results: [
        '99.9% uptime achieved',
        'SOC 2 compliance certified',
        '50% reduction in support tickets',
        '200% increase in online account openings',
      ],
      tech: ['Next.js', 'Python', 'PostgreSQL', 'AWS'],
    },
  ];

  const pricingTiers = [
    {
      name: 'Starter',
      price: 'Starting at $5,000',
      description: 'Perfect for small businesses and startups',
      features: [
        'Up to 5 pages',
        'Responsive design',
        'Basic SEO setup',
        'Contact form',
        'Social media integration',
        'Google Analytics',
        '1 month support',
      ],
      popular: false,
    },
    {
      name: 'Professional',
      price: 'Starting at $15,000',
      description: 'Ideal for growing businesses',
      features: [
        'Up to 15 pages',
        'Custom design',
        'Advanced SEO',
        'CMS integration',
        'E-commerce ready',
        'Blog functionality',
        'Performance optimization',
        '3 months support',
      ],
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom Quote',
      description: 'For large organizations with complex needs',
      features: [
        'Unlimited pages',
        'Custom development',
        'Advanced integrations',
        'Multi-language support',
        'Dedicated team',
        'Priority support',
        'SLA guarantee',
        '12 months support',
      ],
      popular: false,
    },
  ];

  const faqs = [
    {
      question: 'How long does it take to build a website?',
      answer: 'Timeline varies based on complexity. A simple website takes 4-6 weeks, while complex e-commerce or custom web applications can take 3-6 months. We provide detailed timelines during the planning phase.',
    },
    {
      question: 'Do you provide website hosting?',
      answer: 'Yes, we offer managed hosting services with 99.9% uptime guarantee, automated backups, and security monitoring. Alternatively, we can deploy to your preferred hosting provider.',
    },
    {
      question: 'Will my website be mobile-friendly?',
      answer: 'Absolutely! All our websites are built with a mobile-first approach, ensuring perfect display and functionality across all devices, from smartphones to desktop computers.',
    },
    {
      question: 'Can I update the website content myself?',
      answer: 'Yes, we integrate user-friendly Content Management Systems (CMS) like WordPress or custom solutions that allow you to easily update content, images, and pages without technical knowledge.',
    },
    {
      question: 'What about SEO and search rankings?',
      answer: 'We build all websites with SEO best practices including clean code, fast loading times, mobile optimization, meta tags, and structured data. We also offer ongoing SEO services for better rankings.',
    },
    {
      question: 'Do you provide ongoing maintenance and support?',
      answer: 'Yes, we offer comprehensive maintenance packages including security updates, performance optimization, backups, monitoring, and technical support to keep your website running smoothly.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-blue-500/30 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                <span className="flex items-center gap-2">
                  <Code className="h-4 w-4" />
                  Web Application Development
                </span>
              </div>
              <h1 className="mb-6">
                Build Web Applications That Drive Results
              </h1>
              <p className="text-blue-100 mb-8 text-lg">
                Build custom web applications that engage users, support business workflows, and grow with your needs. From concept to launch, we deliver reliable digital experiences.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button
                  onClick={() => onNavigate('client-onboarding')}
                  className="bg-white text-blue-600 hover:bg-blue-50"
                  size="lg"
                >
                  Start Your Project <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  onClick={() => onNavigate('contact')}
                  variant="outline"
                  className="border-white bg-transparent text-white hover:bg-white/10"
                  size="lg"
                >
                  View Portfolio
                </Button>
              </div>
              <div className="flex items-center gap-8 text-sm">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  <span>500+ Sites Delivered</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  <span>98% Client Satisfaction</span>
                </div>
              </div>
            </div>
            <div className="hidden lg:block">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NjE5OTE3NjF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Website development"
                className="rounded-lg shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Why Choose Our Web Application Development Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We combine cutting-edge technology with stunning design to create websites that perform
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-2 hover:border-blue-300 hover:shadow-lg transition-all">
                  <CardContent className="p-6">
                    <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="h-7 w-7 text-blue-600" />
                    </div>
                    <h3 className="mb-3">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Our Technology Stack</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We work with the latest and most reliable technologies to build robust websites
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {technologies.map((tech, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <h3 className="mb-4 text-blue-600">{tech.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {tech.techs.map((t, i) => (
                      <span
                        key={i}
                        className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full text-sm"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Our Development Process</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A proven methodology that ensures quality, transparency, and on-time delivery
            </p>
          </div>
          <div className="space-y-8">
            {process.map((item, index) => (
              <Card key={index} className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid md:grid-cols-4 gap-6 p-6">
                    <div className="md:col-span-1">
                      <div className="text-6xl font-bold text-blue-100 mb-2">{item.step}</div>
                      <h3 className="mb-2">{item.title}</h3>
                    </div>
                    <div className="md:col-span-3">
                      <p className="text-gray-600 mb-4">{item.description}</p>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {item.deliverables.map((deliverable, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-blue-600 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{deliverable}</span>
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

      {/* Case Studies */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Success Stories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Real results from real clients who trusted us with their website development
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            {caseStudies.map((study, index) => (
              <Card key={index} className="overflow-hidden">
                <CardContent className="p-8">
                  <div className="mb-4">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                      {study.industry}
                    </span>
                  </div>
                  <h3 className="mb-4">{study.client}</h3>
                  
                  <div className="mb-4">
                    <h4 className="text-sm uppercase text-gray-500 mb-2">Challenge</h4>
                    <p className="text-gray-700">{study.challenge}</p>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-sm uppercase text-gray-500 mb-2">Solution</h4>
                    <p className="text-gray-700">{study.solution}</p>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-sm uppercase text-gray-500 mb-2">Results</h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {study.results.map((result, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">{result}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {study.tech.map((t, i) => (
                      <span key={i} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                        {t}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Flexible Pricing Plans</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Choose the package that fits your needs and budget
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <Card
                key={index}
                className={`relative ${
                  tier.popular ? 'border-2 border-blue-600 shadow-xl' : ''
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardContent className="p-8">
                  <h3 className="mb-2">{tier.name}</h3>
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-gray-900">{tier.price}</span>
                  </div>
                  <p className="text-gray-600 mb-6">{tier.description}</p>
                  <ul className="space-y-3 mb-8">
                    {tier.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    onClick={() => onNavigate('client-onboarding')}
                    className={`w-full ${
                      tier.popular
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600">
              Everything you need to know about our website development services
            </p>
          </div>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-white border rounded-lg px-6">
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
      <section className="py-20 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6">Ready to Build Your Dream Website?</h2>
          <p className="mb-8 text-blue-100 text-lg">
            Let's discuss your project and create a website that exceeds your expectations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => onNavigate('client-onboarding')}
              className="bg-white text-blue-600 hover:bg-blue-50"
              size="lg"
            >
              Start Your Project <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              onClick={() => onNavigate('contact')}
              variant="outline"
              className="border-white bg-transparent text-white hover:bg-white/10"
              size="lg"
            >
              Schedule a Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
