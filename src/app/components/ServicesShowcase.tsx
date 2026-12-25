import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight, CheckCircle, Cloud, Zap, BarChart2, Shield,
  Monitor, Smartphone, Users, ClipboardCheck,
  FlaskConical, Building2, Link2, ChevronDown, ChevronRight,
  Sparkles, Tag,
} from 'lucide-react';
import { Button } from './ui/button';

interface ServicesShowcaseProps {
  onNavigate: (page: string) => void;
}

const services = [
  {
    category: 'Core services for your website',
    title: 'Cloud & DevOps Engineering',
    icon: Cloud,
    gradient: 'from-blue-500 to-cyan-500',
    bgGradient: 'from-blue-50 to-cyan-50',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-600',
    badgeColor: 'bg-blue-100 text-blue-700',
    description:
      'Build and operate reliable cloud platforms with migration, containerization, CI/CD, and infrastructure automation across AWS, Azure, and Google Cloud.',
    features: [
      'AWS and Azure cloud solutions and migration',
      'Docker, Kubernetes, and cloud-native architecture',
      'CI/CD pipeline and infrastructure automation',
      'Monitoring, observability, and reliability',
      'Infrastructure as Code and configuration management',
      'Cloud cost optimization and security',
    ],
    technologies: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD'],
    benefits: ['40% avg. cost reduction', '99.99% uptime SLA', 'Infinite scalability', 'Global edge coverage'],
    page: 'cloud-services',
  },
  {
    category: 'Core services for your website',
    title: 'Digital Transformation & Modernization',
    icon: Zap,
    gradient: 'from-purple-500 to-violet-500',
    bgGradient: 'from-purple-50 to-violet-50',
    borderColor: 'border-purple-200',
    textColor: 'text-purple-600',
    badgeColor: 'bg-purple-100 text-purple-700',
    description:
      'Modernize legacy systems and business processes through cloud-native architecture, API modernization, and practical technology strategy.',
    features: [
      'Legacy application and database modernization',
      'Monolith-to-microservices migration',
      'MERN to Python and FastAPI migration',
      'API modernization and cloud-native development',
      'Application performance optimization',
      'Technology strategy and change management',
    ],
    technologies: ['RPA', 'AI/ML', 'Microservices', 'GraphQL', 'Low-Code Platforms', 'BPMN'],
    benefits: ['3x faster time-to-market', '60% process efficiency gain', 'Enhanced customer NPS', 'Reduced operational costs'],
    page: 'digital-transformation',
  },
  {
    category: 'Additional specialized services',
    title: 'Data Engineering',
    icon: BarChart2,
    gradient: 'from-indigo-500 to-blue-500',
    bgGradient: 'from-indigo-50 to-blue-50',
    borderColor: 'border-indigo-200',
    textColor: 'text-indigo-600',
    badgeColor: 'bg-indigo-100 text-indigo-700',
    description:
      'Connect and prepare trusted data with resilient pipelines, integrations, and data platform foundations built for analytics and AI.',
    features: [
      'ETL and ELT pipeline development',
      'Data integration across business systems',
      'Batch and streaming data processing',
      'Data warehouse and lakehouse architecture',
      'Data quality, lineage, and governance',
      'Pipeline monitoring and optimization',
    ],
    technologies: ['Snowflake', 'Databricks', 'Apache Spark', 'dbt', 'Airflow', 'Kafka'],
    benefits: ['2x faster decision-making', '360° customer insights', 'Reduced data silos', 'GDPR / HIPAA compliant'],
    page: 'data-analytics',
  },
  {
    category: 'Additional specialized services',
    title: 'Cybersecurity',
    icon: Shield,
    gradient: 'from-red-500 to-rose-500',
    bgGradient: 'from-red-50 to-rose-50',
    borderColor: 'border-red-200',
    textColor: 'text-red-600',
    badgeColor: 'bg-red-100 text-red-700',
    description:
      'Protect your digital assets with comprehensive, proactive cybersecurity solutions — from threat intelligence and penetration testing to SOC operations and zero-trust security architecture.',
    features: [
      'Zero-trust security architecture design',
      'SOC as a Service (24/7 monitoring)',
      'Penetration testing & vulnerability assessments',
      'Identity & Access Management (IAM)',
      'Compliance audits (ISO 27001, SOC2, PCI DSS)',
      'Incident response & threat remediation',
    ],
    technologies: ['SIEM', 'CrowdStrike', 'Palo Alto', 'Splunk', 'Okta', 'HashiCorp Vault'],
    benefits: ['Zero breach track record', 'Mean time to detect < 1hr', 'Full regulatory compliance', '99.5% threat interception'],
    page: 'cybersecurity',
  },
  {
    category: 'Core services for your website',
    title: 'Web Application Development',
    icon: Monitor,
    gradient: 'from-cyan-500 to-teal-500',
    bgGradient: 'from-cyan-50 to-teal-50',
    borderColor: 'border-cyan-200',
    textColor: 'text-cyan-600',
    badgeColor: 'bg-cyan-100 text-cyan-700',
    description:
      'Build web applications with modern frontend and backend frameworks, from full-stack products and SaaS platforms to admin dashboards and portals.',
    features: [
      'React and Next.js frontend development',
      'Node.js and Python/FastAPI backends',
      'Full-stack and SaaS application development',
      'Progressive web applications',
      'Admin dashboards and customer portals',
      'API integration, performance, and accessibility',
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'Python', 'FastAPI', 'TypeScript'],
    benefits: ['< 2s page load time', '98+ Lighthouse score', 'Mobile-first designs', 'Ongoing maintenance SLA'],
    page: 'website-development',
  },
  {
    category: 'Additional specialized services',
    title: 'Mobile Development',
    icon: Smartphone,
    gradient: 'from-orange-500 to-amber-500',
    bgGradient: 'from-orange-50 to-amber-50',
    borderColor: 'border-orange-200',
    textColor: 'text-orange-600',
    badgeColor: 'bg-orange-100 text-orange-700',
    description:
      'Design and develop high-performance native and cross-platform mobile applications for iOS and Android — complete with offline capabilities, push notifications, and app store deployment.',
    features: [
      'Native iOS (Swift) & Android (Kotlin) apps',
      'Cross-platform apps (React Native / Flutter)',
      'App architecture & backend API design',
      'Push notifications & real-time features',
      'App store submission & optimization (ASO)',
      'Ongoing maintenance & version updates',
    ],
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'GraphQL'],
    benefits: ['4.8+ avg app store rating', 'Offline-first capabilities', 'Biometric & 2FA security', 'CI/CD for mobile releases'],
    page: 'mobile-app-development',
  },
  {
    category: 'Core services for your website',
    title: 'IT Staffing & Dedicated Development Teams',
    icon: Users,
    gradient: 'from-emerald-500 to-green-500',
    bgGradient: 'from-emerald-50 to-green-50',
    borderColor: 'border-emerald-200',
    textColor: 'text-emerald-600',
    badgeColor: 'bg-emerald-100 text-emerald-700',
    description:
      'Extend your team with dedicated developers and project-based specialists across frontend, backend, AI, and quality engineering.',
    features: [
      'Dedicated development teams',
      'Full-stack, Python, frontend, and backend developers',
      'AI engineers and QA specialists',
      'Contract and project-based staffing',
      'Team extension and resource augmentation',
      'Candidate screening and onboarding support',
    ],
    technologies: ['Frontend', 'Backend', 'Python', 'AI/ML', 'QA', 'DevOps'],
    benefits: ['Flexible team sizes', 'Role-matched specialists', 'Faster hiring', 'Project-based options'],
    page: 'it-staffing',
  },
  {
    category: 'Core services for your website',
    title: 'Custom Software Development',
    icon: Monitor,
    gradient: 'from-teal-500 to-cyan-500',
    bgGradient: 'from-teal-50 to-cyan-50',
    borderColor: 'border-teal-200',
    textColor: 'text-teal-600',
    badgeColor: 'bg-teal-100 text-teal-700',
    description:
      'Design and build custom software that fits your workflows, from enterprise applications and SaaS products to CRM, ERP, and business process systems.',
    features: [
      'Custom web and enterprise applications',
      'SaaS product development',
      'CRM and ERP systems',
      'Business process management systems',
      'API development and integration',
      'Architecture, delivery, and ongoing iteration',
    ],
    technologies: ['React', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'REST APIs'],
    benefits: ['Built for your workflows', 'Scalable architecture', 'Integrated systems', 'Maintainable delivery'],
    page: 'custom-software',
  },
  {
    category: 'Core services for your website',
    title: 'Software Testing & Quality Engineering',
    icon: FlaskConical,
    gradient: 'from-lime-500 to-green-500',
    bgGradient: 'from-lime-50 to-green-50',
    borderColor: 'border-lime-200',
    textColor: 'text-lime-600',
    badgeColor: 'bg-lime-100 text-lime-700',
    description:
      'Ensure rock-solid software quality with our end-to-end testing services — from functional and performance testing to AI-powered test automation, security testing, and continuous quality assurance.',
    features: [
      'Automated regression & smoke testing',
      'Performance & load testing at scale',
      'Security penetration testing',
      'API, integration & contract testing',
      'Mobile & cross-browser compatibility testing',
      'QA process consulting & test strategy',
    ],
    technologies: ['Selenium', 'Cypress', 'Playwright', 'JMeter', 'Postman', 'JIRA/Xray'],
    benefits: ['95%+ test automation coverage', '70% faster release cycles', 'Zero critical bugs in production', 'Continuous quality gates'],
    page: 'qa-testing',
  },
  {
    category: 'Core services for your website',
    title: 'AI & Agentic AI Solutions',
    icon: Sparkles,
    gradient: 'from-violet-500 to-purple-500',
    bgGradient: 'from-violet-50 to-purple-50',
    borderColor: 'border-violet-200',
    textColor: 'text-violet-600',
    badgeColor: 'bg-violet-100 text-violet-700',
    description:
      'Develop useful AI assistants and agentic workflows with large language models, retrieval-augmented generation, and integrations into your existing tools.',
    features: [
      'AI agent and multi-agent systems',
      'Retrieval-Augmented Generation (RAG)',
      'Enterprise AI assistants and chatbots',
      'MCP server and tool integrations',
      'AI workflow automation',
      'LLM integration and customization',
    ],
    technologies: ['LLMs', 'RAG', 'MCP', 'Vector Databases', 'Python', 'API Integrations'],
    benefits: ['Automated workflows', 'Grounded AI responses', 'Integrated tools', 'Human oversight'],
    page: 'ai-automation',
  },
  {
    category: 'Core services for your website',
    title: 'Application Maintenance & Support',
    icon: ClipboardCheck,
    gradient: 'from-blue-600 to-indigo-600',
    bgGradient: 'from-blue-50 to-indigo-50',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-600',
    badgeColor: 'bg-blue-100 text-blue-700',
    description:
      'Keep business applications reliable, secure, and up to date with production support, bug fixes, enhancements, and performance monitoring.',
    features: [
      'Application maintenance and production support',
      'Bug fixes and feature enhancements',
      'Security and dependency upgrades',
      'Performance monitoring and optimization',
      'Release and incident support',
      'SLA-based support options',
    ],
    technologies: ['Monitoring', 'CI/CD', 'Security Updates', 'Incident Management', 'Performance', 'SLA'],
    benefits: ['Reliable operations', 'Faster issue resolution', 'Reduced technical risk', 'Continuous improvement'],
    page: 'application-maintenance',
  },
  {
    category: 'Additional specialized services',
    title: 'Business Intelligence',
    icon: BarChart2,
    gradient: 'from-indigo-500 to-blue-500',
    bgGradient: 'from-indigo-50 to-blue-50',
    borderColor: 'border-indigo-200',
    textColor: 'text-indigo-600',
    badgeColor: 'bg-indigo-100 text-indigo-700',
    description: 'Turn operational data into useful reporting with clear dashboards, analytics, and decision-ready insights.',
    features: [
      'Analytics dashboards and reporting',
      'KPI definition and data modeling',
      'Self-service business intelligence',
      'Executive and operational reports',
      'Data visualization and storytelling',
      'Forecasting and trend analysis',
    ],
    technologies: ['Power BI', 'Tableau', 'Looker', 'SQL', 'Snowflake', 'dbt'],
    benefits: ['Clear performance visibility', 'Consistent reporting', 'Faster decisions', 'Shared KPI definitions'],
    page: 'data-analytics',
  },
  {
    category: 'Additional specialized services',
    title: 'UI/UX Design',
    icon: Monitor,
    gradient: 'from-cyan-500 to-teal-500',
    bgGradient: 'from-cyan-50 to-teal-50',
    borderColor: 'border-cyan-200',
    textColor: 'text-cyan-600',
    badgeColor: 'bg-cyan-100 text-cyan-700',
    description: 'Shape intuitive digital products through user research, interaction design, prototyping, and reusable design systems.',
    features: [
      'User research and journey mapping',
      'Information architecture and wireframes',
      'Interactive prototypes',
      'Visual and interaction design',
      'Design systems and component libraries',
      'Usability testing and iteration',
    ],
    technologies: ['Figma', 'Prototyping', 'Design Systems', 'WCAG', 'User Research', 'Usability Testing'],
    benefits: ['More usable products', 'Consistent experiences', 'Validated concepts', 'Accessible interfaces'],
    page: 'website-development',
  },
  {
    category: 'Additional specialized services',
    title: 'API Integration',
    icon: Link2,
    gradient: 'from-blue-600 to-indigo-600',
    bgGradient: 'from-blue-50 to-indigo-50',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-600',
    badgeColor: 'bg-blue-100 text-blue-700',
    description: 'Connect third-party and enterprise systems with secure, maintainable APIs and dependable data flows.',
    features: [
      'Third-party API integrations',
      'Enterprise system connectivity',
      'REST and GraphQL API development',
      'Authentication and access control',
      'Data synchronization and transformation',
      'API documentation and monitoring',
    ],
    technologies: ['REST', 'GraphQL', 'OAuth', 'Node.js', 'Python', 'Webhooks'],
    benefits: ['Connected workflows', 'Reliable data exchange', 'Reduced manual entry', 'Reusable integrations'],
    page: 'custom-software',
  },
  {
    category: 'Additional specialized services',
    title: 'E-commerce Development',
    icon: Building2,
    gradient: 'from-orange-500 to-amber-500',
    bgGradient: 'from-orange-50 to-amber-50',
    borderColor: 'border-orange-200',
    textColor: 'text-orange-600',
    badgeColor: 'bg-orange-100 text-orange-700',
    description: 'Create scalable online stores and commerce experiences with product, checkout, and payment integrations.',
    features: [
      'Custom online store development',
      'Shopify and headless commerce',
      'Payment and checkout integrations',
      'Catalog and inventory connections',
      'Mobile-first shopping experiences',
      'Performance and conversion improvements',
    ],
    technologies: ['Shopify', 'React', 'Next.js', 'Stripe', 'Headless CMS', 'REST APIs'],
    benefits: ['Streamlined checkout', 'Connected commerce systems', 'Responsive storefronts', 'Scalable catalog'],
    page: 'website-development',
  },
  {
    category: 'Additional specialized services',
    title: 'Technical Consulting',
    icon: Zap,
    gradient: 'from-purple-500 to-violet-500',
    bgGradient: 'from-purple-50 to-violet-50',
    borderColor: 'border-purple-200',
    textColor: 'text-purple-600',
    badgeColor: 'bg-purple-100 text-purple-700',
    description: 'Make informed technology decisions with architecture guidance, technology strategy, and practical engineering assessments.',
    features: [
      'Solution and system architecture',
      'Technology strategy and roadmaps',
      'Architecture and codebase reviews',
      'Cloud and platform assessments',
      'Engineering process improvement',
      'Modernization planning',
    ],
    technologies: ['Architecture', 'Cloud', 'APIs', 'Security', 'Modernization', 'Engineering Strategy'],
    benefits: ['Clear technical direction', 'Reduced delivery risk', 'Prioritized roadmaps', 'Better architecture decisions'],
    page: 'digital-transformation',
  },
];

export function ServicesShowcase({ onNavigate }: ServicesShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedMobile, setExpandedMobile] = useState<number | null>(0);

  const serviceOrder = [
    'Custom Software Development',
    'AI & Agentic AI Solutions',
    'Web Application Development',
    'Digital Transformation & Modernization',
    'Cloud & DevOps Engineering',
    'Software Testing & Quality Engineering',
    'IT Staffing & Dedicated Development Teams',
    'Application Maintenance & Support',
    'Data Engineering',
    'Business Intelligence',
    'UI/UX Design',
    'Mobile Development',
    'Cybersecurity',
    'API Integration',
    'E-commerce Development',
    'Technical Consulting',
  ];
  const orderedServices = [...services].sort(
    (a, b) => serviceOrder.indexOf(a.title) - serviceOrder.indexOf(b.title),
  );
  const active = orderedServices[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <div>
      {/* ── Desktop: Split Panel Layout ─────────────────────────── */}
      <div className="hidden lg:grid lg:grid-cols-5 gap-6 items-start">
        {/* Left: Service List */}
        <div className="lg:col-span-2 space-y-1.5 sticky top-24">
          {['Core services for your website', 'Additional specialized services'].map((category) => (
            <div key={category} className="space-y-1.5">
              <p className="pt-4 pb-1 px-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                {category}
              </p>
              {orderedServices
                .filter((service) => service.category === category)
                .map((service) => {
                  const index = orderedServices.indexOf(service);
                  const Icon = service.icon;
                  const isActive = activeIndex === index;
                  return (
                    <motion.button
                      key={service.title}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveIndex(index)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-left group ${
                        isActive
                          ? `bg-gradient-to-r ${service.gradient} text-white shadow-lg scale-[1.01]`
                          : 'bg-white/70 hover:bg-white border border-gray-100 hover:border-gray-200 hover:shadow-sm text-gray-700'
                      }`}
                    >
                      <div
                        className={`flex-shrink-0 p-2 rounded-lg ${
                          isActive
                            ? 'bg-white/20'
                            : `bg-gradient-to-br ${service.gradient} bg-opacity-10`
                        }`}
                      >
                        <Icon className="h-4 w-4 text-white" />
                      </div>
                      <span className={`text-sm flex-1 ${isActive ? '' : 'group-hover:text-gray-900'}`}>
                        {service.title}
                      </span>
                      {isActive && (
                        <ChevronRight className="h-4 w-4 text-white/80 flex-shrink-0" />
                      )}
                    </motion.button>
                  );
                })}
            </div>
          ))}
        </div>

        {/* Right: Animated Detail Panel */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.98 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <div
                className={`rounded-2xl bg-gradient-to-br ${active.bgGradient} border ${active.borderColor} p-7 shadow-xl`}
              >
                {/* Header */}
                <div className="flex items-start gap-4 mb-5">
                  <div
                    className={`flex-shrink-0 p-3 rounded-xl bg-gradient-to-br ${active.gradient} shadow-lg`}
                  >
                    <ActiveIcon className="h-7 w-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-gray-800">{active.title}</h3>
                      <span
                        className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${active.badgeColor}`}
                      >
                        <Sparkles className="h-3 w-3" /> Enterprise
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{active.description}</p>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-5">
                  <p className={`text-xs uppercase tracking-wider mb-3 ${active.textColor}`}>
                    What's included
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {active.features.map((feature, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04 }}
                        className="flex items-start gap-2"
                      >
                        <CheckCircle className={`h-4 w-4 flex-shrink-0 mt-0.5 ${active.textColor}`} />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="mb-5">
                  <p className={`text-xs uppercase tracking-wider mb-3 ${active.textColor}`}>
                    Technologies & Tools
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {active.technologies.map((tech, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.04 }}
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs border ${active.borderColor} ${active.badgeColor} shadow-sm`}
                      >
                        <Tag className="h-3 w-3" />
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Benefits */}
                <div className="mb-6">
                  <p className={`text-xs uppercase tracking-wider mb-3 ${active.textColor}`}>
                    Key outcomes
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {active.benefits.map((benefit, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className={`bg-white/70 rounded-xl p-3 text-center border ${active.borderColor} shadow-sm`}
                      >
                        <p className={`text-xs ${active.textColor}`}>{benefit}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <Button
                  onClick={() => onNavigate(active.page)}
                  className={`bg-gradient-to-r ${active.gradient} text-white hover:opacity-90 shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl`}
                  size="lg"
                >
                  Explore {active.title}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ── Mobile: Accordion Layout ─────────────────────────────── */}
      <div className="lg:hidden space-y-3">
        {['Core services for your website', 'Additional specialized services'].map((category) => (
          <div key={category}>
            <h3 className="px-1 pt-3 pb-2 text-sm font-semibold uppercase tracking-wider text-gray-500">
              {category}
            </h3>
            <div className="space-y-3">
              {orderedServices
                .filter((service) => service.category === category)
                .map((service) => {
                  const index = orderedServices.indexOf(service);
                  const Icon = service.icon;
                  const isOpen = expandedMobile === index;
                  return (
            <div
              key={service.title}
              className={`rounded-2xl overflow-hidden border transition-all duration-300 ${
                isOpen ? `${service.borderColor} shadow-lg` : 'border-gray-100 shadow-sm'
              }`}
            >
              {/* Accordion Header */}
              <button
                onClick={() => setExpandedMobile(isOpen ? null : index)}
                className={`w-full flex items-center gap-3 px-5 py-4 transition-all ${
                  isOpen
                    ? `bg-gradient-to-r ${service.gradient} text-white`
                    : 'bg-white/80 hover:bg-white text-gray-700'
                }`}
              >
                <div className={`flex-shrink-0 p-2 rounded-lg ${isOpen ? 'bg-white/20' : `bg-gradient-to-br ${service.gradient}`}`}>
                  <Icon className="h-4 w-4 text-white" />
                </div>
                <span className="text-sm flex-1 text-left">{service.title}</span>
                <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
                  <ChevronDown className={`h-5 w-5 ${isOpen ? 'text-white/80' : 'text-gray-400'}`} />
                </motion.div>
              </button>

              {/* Accordion Body */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className={`bg-gradient-to-br ${service.bgGradient} px-5 py-5 space-y-4`}>
                      {/* Description */}
                      <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>

                      {/* Features */}
                      <div>
                        <p className={`text-xs uppercase tracking-wider mb-2 ${service.textColor}`}>What's included</p>
                        <div className="space-y-1.5">
                          {service.features.map((feature, i) => (
                            <div key={i} className="flex items-start gap-2">
                              <CheckCircle className={`h-4 w-4 flex-shrink-0 mt-0.5 ${service.textColor}`} />
                              <span className="text-sm text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Technologies */}
                      <div>
                        <p className={`text-xs uppercase tracking-wider mb-2 ${service.textColor}`}>Technologies</p>
                        <div className="flex flex-wrap gap-2">
                          {service.technologies.map((tech, i) => (
                            <span
                              key={i}
                              className={`text-xs px-2.5 py-1 rounded-full border ${service.borderColor} ${service.badgeColor}`}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Benefits */}
                      <div className="grid grid-cols-2 gap-2">
                        {service.benefits.map((benefit, i) => (
                          <div key={i} className={`bg-white/70 rounded-xl p-2.5 text-center border ${service.borderColor}`}>
                            <p className={`text-xs ${service.textColor}`}>{benefit}</p>
                          </div>
                        ))}
                      </div>

                      {/* CTA */}
                      <button
                        onClick={() => onNavigate(service.page)}
                        className={`flex items-center gap-2 text-sm ${service.textColor} group`}
                      >
                        Explore {service.title}
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
                  );
                })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
