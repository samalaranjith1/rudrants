import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight, CheckCircle, Cloud, Zap, BarChart2, Shield,
  Monitor, Smartphone, Users, ClipboardCheck, GitBranch,
  FlaskConical, Building2, Link2, ChevronDown, ChevronRight,
  Sparkles, Tag,
} from 'lucide-react';
import { GlassyCard } from './ui/glassy-card';
import { Button } from './ui/button';

interface ServicesShowcaseProps {
  onNavigate: (page: string) => void;
}

const services = [
  {
    title: 'Cloud Services',
    icon: Cloud,
    gradient: 'from-blue-500 to-cyan-500',
    bgGradient: 'from-blue-50 to-cyan-50',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-600',
    badgeColor: 'bg-blue-100 text-blue-700',
    description:
      'Accelerate innovation with enterprise-grade cloud infrastructure, seamless multi-cloud migration, and fully managed cloud operations across AWS, Azure, and Google Cloud Platform.',
    features: [
      'Cloud migration & workload modernization',
      'Infrastructure as Code (Terraform, Pulumi)',
      'FinOps & cost optimization strategies',
      '24/7 managed cloud operations & monitoring',
      'Multi-cloud & hybrid architecture design',
      'Cloud security, compliance & governance',
    ],
    technologies: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Terraform', 'Docker'],
    benefits: ['40% avg. cost reduction', '99.99% uptime SLA', 'Infinite scalability', 'Global edge coverage'],
    page: 'cloud-services',
  },
  {
    title: 'Digital Transformation',
    icon: Zap,
    gradient: 'from-purple-500 to-violet-500',
    bgGradient: 'from-purple-50 to-violet-50',
    borderColor: 'border-purple-200',
    textColor: 'text-purple-600',
    badgeColor: 'bg-purple-100 text-purple-700',
    description:
      'Reimagine and transform your entire business ecosystem with AI-driven process automation, legacy modernization, and customer-centric digital experiences that future-proof your operations.',
    features: [
      'End-to-end digital strategy & roadmap',
      'Legacy system modernization & migration',
      'Intelligent process automation (RPA + AI)',
      'Customer experience journey redesign',
      'API-first microservices architecture',
      'Change management & adoption support',
    ],
    technologies: ['RPA', 'AI/ML', 'Microservices', 'GraphQL', 'Low-Code Platforms', 'BPMN'],
    benefits: ['3x faster time-to-market', '60% process efficiency gain', 'Enhanced customer NPS', 'Reduced operational costs'],
    page: 'digital-transformation',
  },
  {
    title: 'Data & Analytics',
    icon: BarChart2,
    gradient: 'from-indigo-500 to-blue-500',
    bgGradient: 'from-indigo-50 to-blue-50',
    borderColor: 'border-indigo-200',
    textColor: 'text-indigo-600',
    badgeColor: 'bg-indigo-100 text-indigo-700',
    description:
      'Unlock the full potential of your enterprise data with advanced analytics, real-time dashboards, AI/ML models, and data governance frameworks that drive confident business decisions.',
    features: [
      'Data warehouse & lakehouse architecture',
      'Real-time streaming & batch analytics',
      'AI/ML model development & MLOps',
      'Self-service BI dashboards & reports',
      'Data quality, lineage & governance',
      'Predictive analytics & forecasting',
    ],
    technologies: ['Snowflake', 'Databricks', 'Apache Spark', 'Power BI', 'TensorFlow', 'dbt'],
    benefits: ['2x faster decision-making', '360° customer insights', 'Reduced data silos', 'GDPR / HIPAA compliant'],
    page: 'data-analytics',
  },
  {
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
    title: 'Website Development',
    icon: Monitor,
    gradient: 'from-cyan-500 to-teal-500',
    bgGradient: 'from-cyan-50 to-teal-50',
    borderColor: 'border-cyan-200',
    textColor: 'text-cyan-600',
    badgeColor: 'bg-cyan-100 text-cyan-700',
    description:
      'Build blazing-fast, visually stunning, and SEO-optimized websites using modern frameworks. From corporate portals to large-scale e-commerce platforms, we craft digital experiences that convert.',
    features: [
      'Custom UI/UX design & prototyping',
      'Responsive & PWA development',
      'Headless CMS & e-commerce integrations',
      'Performance optimization (Core Web Vitals)',
      'SEO-first architecture & structured data',
      'Accessibility (WCAG 2.1 AA) compliance',
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Contentful', 'Shopify'],
    benefits: ['< 2s page load time', '98+ Lighthouse score', 'Mobile-first designs', 'Ongoing maintenance SLA'],
    page: 'website-development',
  },
  {
    title: 'Mobile App Development',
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
    title: 'IT Staffing & Hiring',
    icon: Users,
    gradient: 'from-emerald-500 to-green-500',
    bgGradient: 'from-emerald-50 to-green-50',
    borderColor: 'border-emerald-200',
    textColor: 'text-emerald-600',
    badgeColor: 'bg-emerald-100 text-emerald-700',
    description:
      'Access a pre-vetted talent pool of 50,000+ IT professionals for contract, contract-to-hire, and permanent placements. Scale your team rapidly with skilled engineers matched to your exact requirements.',
    features: [
      'Permanent & contract IT recruitment',
      'Resource augmentation & team extension',
      'Technical skills screening & coding tests',
      'Executive & leadership tech hiring',
      'Global talent sourcing (onshore/offshore)',
      'Onboarding & HR compliance support',
    ],
    technologies: ['ATS Platforms', 'HackerRank', 'LinkedIn Recruiter', 'SAP HCM', 'Workday', 'Greenhouse'],
    benefits: ['50,000+ talent network', '< 48hr candidate shortlist', '90% retention rate', 'Flexible engagement models'],
    page: 'it-staffing',
  },
  {
    title: 'Background Verification',
    icon: ClipboardCheck,
    gradient: 'from-teal-500 to-cyan-500',
    bgGradient: 'from-teal-50 to-cyan-50',
    borderColor: 'border-teal-200',
    textColor: 'text-teal-600',
    badgeColor: 'bg-teal-100 text-teal-700',
    description:
      'Conduct thorough, rapid, and globally compliant background checks for employees, vendors, and contractors — covering employment history, criminal records, education, and reference verification.',
    features: [
      'Employment history & reference verification',
      'Global criminal record checks',
      'Education & certification authentication',
      'Credit & financial background checks',
      'Social media & digital footprint analysis',
      'GDPR & regional compliance management',
    ],
    technologies: ['Checkr', 'HireRight', 'ADP Screening', 'Automated OCR', 'Blockchain Credentials', 'API Integrations'],
    benefits: ['Results in 24–72 hours', 'Global coverage (180+ countries)', '99.8% accuracy rate', 'Fully GDPR compliant'],
    page: 'background-verification',
  },
  {
    title: 'DevOps & CI/CD',
    icon: GitBranch,
    gradient: 'from-amber-500 to-yellow-500',
    bgGradient: 'from-amber-50 to-yellow-50',
    borderColor: 'border-amber-200',
    textColor: 'text-amber-600',
    badgeColor: 'bg-amber-100 text-amber-700',
    description:
      'Streamline your software delivery lifecycle with robust DevOps practices, automated CI/CD pipelines, GitOps workflows, and platform engineering — enabling teams to ship faster with confidence.',
    features: [
      'CI/CD pipeline design & implementation',
      'GitOps & trunk-based development workflows',
      'Container orchestration (Kubernetes / EKS)',
      'Infrastructure automation & IaC',
      'Observability: monitoring, logging, tracing',
      'Site Reliability Engineering (SRE) practices',
    ],
    technologies: ['Jenkins', 'GitHub Actions', 'ArgoCD', 'Kubernetes', 'Prometheus', 'Grafana'],
    benefits: ['10x faster deployments', '80% reduction in incidents', 'Automated rollbacks', 'DORA metrics improvement'],
    page: 'devops-services',
  },
  {
    title: 'QA & Testing',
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
    title: 'ERP / CRM Solutions',
    icon: Building2,
    gradient: 'from-violet-500 to-purple-500',
    bgGradient: 'from-violet-50 to-purple-50',
    borderColor: 'border-violet-200',
    textColor: 'text-violet-600',
    badgeColor: 'bg-violet-100 text-violet-700',
    description:
      'Implement, customize, and integrate enterprise-grade ERP and CRM systems that unify your operations, enhance customer relationships, and deliver real-time business intelligence across your organization.',
    features: [
      'SAP S/4HANA & Oracle ERP implementation',
      'Salesforce CRM & CPQ configuration',
      'Custom module development & extensions',
      'Multi-system integration & data migration',
      'Training, go-live support & hypercare',
      'Ongoing managed services & upgrades',
    ],
    technologies: ['SAP S/4HANA', 'Salesforce', 'Oracle', 'Microsoft Dynamics', 'Odoo', 'HubSpot'],
    benefits: ['50%+ operational efficiency', 'Single source of truth', 'Real-time reporting', 'Scalable to global rollouts'],
    page: 'erp-crm',
  },
  {
    title: 'Blockchain Development',
    icon: Link2,
    gradient: 'from-blue-600 to-indigo-600',
    bgGradient: 'from-blue-50 to-indigo-50',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-600',
    badgeColor: 'bg-blue-100 text-blue-700',
    description:
      'Build decentralized, trustless, and tamper-proof applications using blockchain technology — from smart contracts and DeFi protocols to enterprise supply chain transparency and NFT platforms.',
    features: [
      'Smart contract development & auditing (Solidity)',
      'DeFi protocol & tokenomics design',
      'Enterprise private blockchain (Hyperledger)',
      'NFT marketplace & digital asset platforms',
      'Cross-chain interoperability solutions',
      'Blockchain integration with legacy systems',
    ],
    technologies: ['Ethereum', 'Solana', 'Hyperledger Fabric', 'Solidity', 'Web3.js', 'IPFS'],
    benefits: ['Immutable audit trails', 'Eliminated intermediaries', 'Automated smart contracts', 'Transparent supply chains'],
    page: 'blockchain',
  },
];

export function ServicesShowcase({ onNavigate }: ServicesShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedMobile, setExpandedMobile] = useState<number | null>(0);

  const active = services[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <div>
      {/* ── Desktop: Split Panel Layout ─────────────────────────── */}
      <div className="hidden lg:grid lg:grid-cols-5 gap-6 items-start">
        {/* Left: Service List */}
        <div className="lg:col-span-2 space-y-1.5 sticky top-24">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isActive = activeIndex === index;
            return (
              <motion.button
                key={index}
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
                  <Icon
                    className={`h-4 w-4 ${isActive ? 'text-white' : 'text-white'}`}
                  />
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
        {services.map((service, index) => {
          const Icon = service.icon;
          const isOpen = expandedMobile === index;
          return (
            <div
              key={index}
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
  );
}
