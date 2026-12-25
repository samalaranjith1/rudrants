import { useState } from 'react';
import { Toaster } from './components/ui/sonner';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { FloatingPortalButtons } from './components/FloatingPortalButtons';
import { Home } from './components/pages/Home';
import { About } from './components/pages/About';
import { CloudServices } from './components/pages/CloudServices';
import { ServicePage } from './components/pages/ServicePage';
import { IndustryPage } from './components/pages/IndustryPage';
import { Contact } from './components/pages/Contact';
import { Careers } from './components/pages/Careers';
import { ClientOnboarding } from './components/pages/ClientOnboarding';
import { WebsiteDevelopmentPage } from './components/pages/services/WebsiteDevelopmentPage';
import { MobileAppDevelopmentPage } from './components/pages/services/MobileAppDevelopmentPage';
import { ITStaffingPage } from './components/pages/services/ITStaffingPage';
import { EmployeePortalLogin } from './components/portals/EmployeePortalLogin';
import { EmployeeDashboard } from './components/portals/employee/EmployeeDashboard';
import { AdminDashboard } from './components/portals/employee/AdminDashboard';
import { EmployeeTimesheet } from './components/portals/employee/EmployeeTimesheet';
import { EmployeeLeave } from './components/portals/employee/EmployeeLeave';
import { EmployeeTasks } from './components/portals/employee/EmployeeTasks';
import { EmployeeDirectory } from './components/portals/employee/EmployeeDirectory';
import { EmployeeProfile } from './components/portals/employee/EmployeeProfile';
import { EmployeePayroll } from './components/portals/employee/EmployeePayroll';
import { EmployeeAttendance } from './components/portals/employee/EmployeeAttendance';
import { EmployeeTrainings } from './components/portals/employee/EmployeeTrainings';
import { EmployeeITSupport } from './components/portals/employee/EmployeeITSupport';
import { PlaceholderPage } from './components/portals/employee/PlaceholderPage';
import { ClientPortalLogin } from './components/portals/ClientPortalLogin';
import { ClientDashboard } from './components/portals/client/ClientDashboard';
import { ClientProjects } from './components/portals/client/ClientProjects';
import { ClientInvoices } from './components/portals/client/ClientInvoices';
import { ClientTickets } from './components/portals/client/ClientTickets';
import { ClientDocuments } from './components/portals/client/ClientDocuments';
import { JobSeekerPortalLogin } from './components/portals/JobSeekerPortalLogin';
import { JobSeekerDashboard } from './components/portals/jobseeker/JobSeekerDashboard';
import { InvestorPortalLogin } from './components/portals/InvestorPortalLogin';
import { InvestorDashboard } from './components/portals/investor/InvestorDashboard';
import { HRPortalLogin } from './components/portals/HRPortalLogin';
import { HRDashboard } from './components/portals/hr/HRDashboard';
import { CompanyPortalLogin } from './components/portals/CompanyPortalLogin';
import { CompanyDashboard } from './components/portals/company/CompanyDashboard';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isEmployeeLoggedIn, setIsEmployeeLoggedIn] = useState(false);
  const [isClientLoggedIn, setIsClientLoggedIn] = useState(false);
  const [isJobSeekerLoggedIn, setIsJobSeekerLoggedIn] = useState(false);
  const [isInvestorLoggedIn, setIsInvestorLoggedIn] = useState(false);
  const [isHRLoggedIn, setIsHRLoggedIn] = useState(false);
  const [isCompanyLoggedIn, setIsCompanyLoggedIn] = useState(false);
  const [employeeRole, setEmployeeRole] = useState<'employee' | 'manager' | 'admin'>('employee');

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const handleEmployeeLogin = (role: 'employee' | 'manager' | 'admin') => {
    setIsEmployeeLoggedIn(true);
    setEmployeeRole(role);
  };

  const handleEmployeeLogout = () => {
    setIsEmployeeLoggedIn(false);
    setEmployeeRole('employee');
  };

  const handleClientLogin = () => {
    setIsClientLoggedIn(true);
  };

  const handleClientLogout = () => {
    setIsClientLoggedIn(false);
  };

  const handleJobSeekerLogin = () => {
    setIsJobSeekerLoggedIn(true);
  };

  const handleJobSeekerLogout = () => {
    setIsJobSeekerLoggedIn(false);
  };

  const handleInvestorLogin = () => {
    setIsInvestorLoggedIn(true);
  };

  const handleInvestorLogout = () => {
    setIsInvestorLoggedIn(false);
  };

  const handleHRLogin = () => {
    setIsHRLoggedIn(true);
  };

  const handleHRLogout = () => {
    setIsHRLoggedIn(false);
  };

  const handleCompanyLogin = () => {
    setIsCompanyLoggedIn(true);
  };

  const handleCompanyLogout = () => {
    setIsCompanyLoggedIn(false);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      
      case 'about':
        return <About onNavigate={handleNavigate} />;
      
      case 'cloud-services':
        return <CloudServices onNavigate={handleNavigate} />;
      
      case 'digital-transformation':
        return (
          <ServicePage
            onNavigate={handleNavigate}
            title="Digital Transformation"
            description="Navigate your digital transformation journey with confidence. We help organizations reimagine their business models, processes, and customer experiences through innovative digital solutions."
            heroImage="https://images.unsplash.com/photo-1644325349124-d1756b79dd42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwdHJhbnNmb3JtYXRpb258ZW58MXx8fHwxNzYxOTczMTM1fDA&ixlib=rb-4.1.0&q=80&w=1080"
            offerings={[
              {
                title: 'Strategy & Consulting',
                description: 'Develop comprehensive digital strategies aligned with your business goals and market demands.',
              },
              {
                title: 'Process Automation',
                description: 'Streamline operations with intelligent automation and workflow optimization.',
              },
              {
                title: 'Customer Experience',
                description: 'Create exceptional digital experiences that drive engagement and loyalty.',
              },
              {
                title: 'Legacy Modernization',
                description: 'Transform legacy systems into modern, agile platforms.',
              },
              {
                title: 'Change Management',
                description: 'Ensure successful adoption with comprehensive change management programs.',
              },
              {
                title: 'Innovation Labs',
                description: 'Experiment with emerging technologies in a low-risk environment.',
              },
            ]}
            benefits={[
              'Accelerate time-to-market for new products and services',
              'Improve operational efficiency by 30-50%',
              'Enhanced customer satisfaction and engagement',
              'Data-driven decision making across the organization',
              'Increased agility and ability to adapt to market changes',
              'New revenue streams through digital channels',
            ]}
            ctaTitle="Start Your Digital Transformation"
            ctaDescription="Let's work together to create a digital-first future for your organization"
          />
        );
      
      case 'data-analytics':
        return (
          <ServicePage
            onNavigate={handleNavigate}
            title="Data & Analytics"
            description="Turn data into actionable insights. Our advanced analytics solutions help you make informed decisions, predict trends, and gain a competitive edge in your industry."
            heroImage="https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc2MTk1NzAyNnww&ixlib=rb-4.1.0&q=80&w=1080"
            offerings={[
              {
                title: 'Business Intelligence',
                description: 'Interactive dashboards and reports for real-time business insights.',
              },
              {
                title: 'Predictive Analytics',
                description: 'Forecast trends and outcomes with machine learning models.',
              },
              {
                title: 'Data Warehousing',
                description: 'Build scalable data warehouses for centralized analytics.',
              },
              {
                title: 'Big Data Solutions',
                description: 'Process and analyze massive datasets for meaningful insights.',
              },
              {
                title: 'Data Governance',
                description: 'Ensure data quality, security, and compliance.',
              },
              {
                title: 'Advanced Visualization',
                description: 'Create compelling visual stories from complex data.',
              },
            ]}
            benefits={[
              'Make data-driven decisions with confidence',
              'Identify new revenue opportunities through analytics',
              'Reduce costs through operational insights',
              'Improve forecasting accuracy by 40%+',
              'Real-time visibility into business performance',
              'Compliance with data privacy regulations',
            ]}
            ctaTitle="Unlock the Power of Your Data"
            ctaDescription="Transform raw data into strategic insights that drive business growth"
          />
        );
      
      case 'cybersecurity':
        return (
          <ServicePage
            onNavigate={handleNavigate}
            title="Cybersecurity"
            description="Protect your business from evolving cyber threats. Our comprehensive security solutions safeguard your data, infrastructure, and reputation in an increasingly digital world."
            heroImage="https://images.unsplash.com/photo-1760199789455-49098afd02f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NjE5MDA4Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080"
            offerings={[
              {
                title: 'Security Assessment',
                description: 'Comprehensive evaluation of your security posture and vulnerabilities.',
              },
              {
                title: 'Threat Detection',
                description: '24/7 monitoring and rapid response to security incidents.',
              },
              {
                title: 'Identity Management',
                description: 'Secure access control and identity governance solutions.',
              },
              {
                title: 'Cloud Security',
                description: 'Protect your cloud infrastructure and applications.',
              },
              {
                title: 'Compliance Management',
                description: 'Ensure compliance with industry regulations and standards.',
              },
              {
                title: 'Security Training',
                description: 'Build a security-aware culture across your organization.',
              },
            ]}
            benefits={[
              'Reduce risk of data breaches and cyber attacks',
              'Protect customer trust and brand reputation',
              'Ensure compliance with regulations (GDPR, HIPAA, etc.)',
              '24/7 security monitoring and incident response',
              'Minimize downtime from security incidents',
              'Stay ahead of emerging threats',
            ]}
            ctaTitle="Strengthen Your Security Posture"
            ctaDescription="Partner with cybersecurity experts to protect what matters most"
          />
        );
      
      case 'ai-automation':
        return (
          <ServicePage
            onNavigate={handleNavigate}
            title="AI & Automation"
            description="Harness the power of artificial intelligence and automation to transform your business operations, enhance decision-making, and create innovative customer experiences."
            heroImage="https://images.unsplash.com/photo-1599580546605-a86af98dbdb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2MTk1MTExOXww&ixlib=rb-4.1.0&q=80&w=1080"
            offerings={[
              {
                title: 'Machine Learning',
                description: 'Build custom ML models for predictions, classifications, and recommendations.',
              },
              {
                title: 'Natural Language Processing',
                description: 'Extract insights from text and enable conversational AI.',
              },
              {
                title: 'Robotic Process Automation',
                description: 'Automate repetitive tasks and streamline workflows.',
              },
              {
                title: 'Computer Vision',
                description: 'Enable visual recognition and analysis capabilities.',
              },
              {
                title: 'AI Strategy',
                description: 'Develop AI roadmaps aligned with business objectives.',
              },
              {
                title: 'Intelligent Chatbots',
                description: 'Deploy AI-powered virtual assistants for customer service.',
              },
            ]}
            benefits={[
              'Reduce operational costs by 40-60% through automation',
              'Improve accuracy and reduce human error',
              'Scale operations without proportional headcount increases',
              'Enable employees to focus on high-value tasks',
              'Enhance customer experiences with AI-powered personalization',
              'Gain competitive advantage through AI innovation',
            ]}
            ctaTitle="Transform with AI & Automation"
            ctaDescription="Discover how AI can revolutionize your business operations and strategy"
          />
        );
      
      case 'website-development':
        return <WebsiteDevelopmentPage onNavigate={handleNavigate} />;
      
      case 'mobile-app-development':
        return <MobileAppDevelopmentPage onNavigate={handleNavigate} />;
      
      case 'it-staffing':
        return <ITStaffingPage onNavigate={handleNavigate} />;
      
      case 'background-verification':
        return (
          <ServicePage
            onNavigate={handleNavigate}
            title="Background Verification Services"
            description="Ensure workplace safety and compliance with comprehensive background screening. Our thorough verification services help you make informed hiring decisions and protect your organization."
            heroImage="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWNrZ3JvdW5kJTIwY2hlY2t8ZW58MXx8fHwxNzYxOTkxNzYxfDA&ixlib=rb-4.1.0&q=80&w=1080"
            offerings={[
              {
                title: 'Employment Verification',
                description: 'Verify work history, job titles, and dates of employment.',
              },
              {
                title: 'Education Verification',
                description: 'Confirm degrees, certifications, and academic credentials.',
              },
              {
                title: 'Criminal Background Checks',
                description: 'Comprehensive criminal record searches at all levels.',
              },
              {
                title: 'Reference Checks',
                description: 'Professional reference validation and feedback.',
              },
              {
                title: 'Identity Verification',
                description: 'Confirm identity through government databases.',
              },
              {
                title: 'Credit History Checks',
                description: 'Financial responsibility assessment for sensitive roles.',
              },
            ]}
            benefits={[
              'Reduce hiring risks and protect your organization',
              'Ensure compliance with industry regulations',
              'Fast turnaround times (24-72 hours)',
              'FCRA and EEOC compliant processes',
              'Secure, confidential handling of sensitive data',
              'Detailed reports with actionable insights',
            ]}
            ctaTitle="Secure Your Hiring Process"
            ctaDescription="Partner with us for reliable background verification services"
          />
        );
      
      case 'devops-services':
        return (
          <ServicePage
            onNavigate={handleNavigate}
            title="DevOps & CI/CD Services"
            description="Accelerate software delivery with modern DevOps practices. We help organizations implement automation, improve collaboration, and achieve continuous delivery excellence."
            heroImage="https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXZvcHMlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2MTk5MTc2MXww&ixlib=rb-4.1.0&q=80&w=1080"
            offerings={[
              {
                title: 'CI/CD Pipeline Setup',
                description: 'Automated build, test, and deployment pipelines.',
              },
              {
                title: 'Infrastructure as Code',
                description: 'Terraform, CloudFormation, and Ansible automation.',
              },
              {
                title: 'Container Orchestration',
                description: 'Docker and Kubernetes implementation and management.',
              },
              {
                title: 'Monitoring & Logging',
                description: 'Comprehensive observability with modern tools.',
              },
              {
                title: 'Cloud Migration',
                description: 'Seamless transition to AWS, Azure, or Google Cloud.',
              },
              {
                title: 'DevSecOps',
                description: 'Security integrated into every stage of development.',
              },
            ]}
            benefits={[
              'Deploy code up to 200x more frequently',
              'Reduce deployment failures by 50%',
              'Recover from incidents 24x faster',
              'Improve team collaboration and productivity',
              'Lower infrastructure costs through automation',
              '24/7 monitoring and proactive issue resolution',
            ]}
            ctaTitle="Transform Your Development Process"
            ctaDescription="Implement DevOps practices that accelerate delivery and improve quality"
          />
        );
      
      case 'qa-testing':
        return (
          <ServicePage
            onNavigate={handleNavigate}
            title="QA & Testing Services"
            description="Ensure flawless software quality with comprehensive testing services. Our expert QA team uses industry-leading tools and methodologies to deliver bug-free applications."
            heroImage="https://images.unsplash.com/photo-1516321497487-e288fb19713f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMHRlc3Rpbmd8ZW58MXx8fHwxNzYxOTkxNzYxfDA&ixlib=rb-4.1.0&q=80&w=1080"
            offerings={[
              {
                title: 'Functional Testing',
                description: 'Verify that all features work as expected.',
              },
              {
                title: 'Automation Testing',
                description: 'Selenium, Cypress, and other automation frameworks.',
              },
              {
                title: 'Performance Testing',
                description: 'Load, stress, and scalability testing for optimal performance.',
              },
              {
                title: 'Security Testing',
                description: 'Identify vulnerabilities and security risks.',
              },
              {
                title: 'Mobile App Testing',
                description: 'iOS and Android testing across multiple devices.',
              },
              {
                title: 'API Testing',
                description: 'Comprehensive REST and SOAP API validation.',
              },
            ]}
            benefits={[
              'Reduce post-release defects by 80%',
              'Faster time-to-market with parallel testing',
              'Lower development costs through early bug detection',
              'Improved user satisfaction and retention',
              'Compliance with quality standards',
              'Detailed test reports and recommendations',
            ]}
            ctaTitle="Ensure Software Quality"
            ctaDescription="Partner with QA experts to deliver flawless applications"
          />
        );
      
      case 'erp-crm':
        return (
          <ServicePage
            onNavigate={handleNavigate}
            title="ERP & CRM Solutions"
            description="Streamline business operations with integrated ERP and CRM systems. We implement, customize, and support leading enterprise platforms to drive efficiency and growth."
            heroImage="https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlcnAlMjBzeXN0ZW18ZW58MXx8fHwxNzYxOTkxNzYxfDA&ixlib=rb-4.1.0&q=80&w=1080"
            offerings={[
              {
                title: 'ERP Implementation',
                description: 'SAP, Oracle, Microsoft Dynamics implementation services.',
              },
              {
                title: 'CRM Deployment',
                description: 'Salesforce, HubSpot, and custom CRM solutions.',
              },
              {
                title: 'System Integration',
                description: 'Connect ERP/CRM with existing business systems.',
              },
              {
                title: 'Custom Development',
                description: 'Tailored modules and features for your unique needs.',
              },
              {
                title: 'Data Migration',
                description: 'Seamless transfer of data from legacy systems.',
              },
              {
                title: 'Training & Support',
                description: 'User training and ongoing technical support.',
              },
            ]}
            benefits={[
              'Centralize business data and processes',
              'Improve decision-making with real-time insights',
              'Increase operational efficiency by 30-40%',
              'Better customer relationship management',
              'Scalable solutions that grow with your business',
              'Reduce manual errors and data duplication',
            ]}
            ctaTitle="Transform Your Business Operations"
            ctaDescription="Implement enterprise systems that drive efficiency and growth"
          />
        );
      
      case 'blockchain':
        return (
          <ServicePage
            onNavigate={handleNavigate}
            title="Blockchain Development"
            description="Build secure, transparent, and decentralized applications with blockchain technology. From smart contracts to DeFi platforms, we deliver cutting-edge blockchain solutions."
            heroImage="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9ja2NoYWluJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NjE5OTE3NjF8MA&ixlib=rb-4.1.0&q=80&w=1080"
            offerings={[
              {
                title: 'Smart Contracts',
                description: 'Develop and audit Ethereum, Solidity smart contracts.',
              },
              {
                title: 'DApp Development',
                description: 'Build decentralized applications on various blockchains.',
              },
              {
                title: 'NFT Platforms',
                description: 'Create NFT marketplaces and minting platforms.',
              },
              {
                title: 'DeFi Solutions',
                description: 'Decentralized finance platforms and protocols.',
              },
              {
                title: 'Private Blockchain',
                description: 'Enterprise blockchain solutions with Hyperledger.',
              },
              {
                title: 'Tokenization',
                description: 'Create and manage digital tokens and cryptocurrencies.',
              },
            ]}
            benefits={[
              'Enhanced security through decentralization',
              'Transparent and immutable record-keeping',
              'Reduced transaction costs and intermediaries',
              'Increased trust and accountability',
              'Global accessibility 24/7',
              'Smart contract automation',
            ]}
            ctaTitle="Innovate with Blockchain"
            ctaDescription="Build the future with secure, decentralized technology"
          />
        );
      
      case 'healthcare':
        return (
          <IndustryPage
            onNavigate={handleNavigate}
            title="Healthcare"
            description="Transforming healthcare delivery through innovative technology solutions. We help healthcare organizations improve patient outcomes, streamline operations, and navigate digital transformation."
            heroImage="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NjE5OTE3NjF8MA&ixlib=rb-4.1.0&q=80&w=1080"
            challenges={[
              'Managing and integrating electronic health records (EHR) across systems',
              'Ensuring data security and HIPAA compliance',
              'Improving patient engagement and experience',
              'Reducing operational costs while maintaining quality care',
              'Adapting to telehealth and remote patient monitoring',
              'Leveraging AI for diagnostics and treatment planning',
            ]}
            solutions={[
              {
                title: 'EHR Integration',
                description: 'Seamless integration of electronic health record systems for unified patient data.',
              },
              {
                title: 'Telehealth Platforms',
                description: 'Enable remote consultations and virtual care delivery.',
              },
              {
                title: 'Healthcare Analytics',
                description: 'Improve outcomes with predictive analytics and population health management.',
              },
              {
                title: 'Medical IoT',
                description: 'Connected devices for real-time patient monitoring.',
              },
              {
                title: 'AI Diagnostics',
                description: 'AI-powered tools for medical imaging and diagnostic support.',
              },
              {
                title: 'Compliance Solutions',
                description: 'Ensure HIPAA compliance and data security.',
              },
            ]}
            caseStudy={{
              client: 'Regional Hospital Network',
              challenge: 'Fragmented patient data across multiple legacy systems leading to inefficiencies and patient safety concerns.',
              solution: 'Implemented a unified EHR platform with AI-powered analytics and integrated telehealth capabilities.',
              results: [
                '40% reduction in patient wait times',
                '30% improvement in diagnostic accuracy',
                '25% decrease in operational costs',
                '95% patient satisfaction rate',
                'Full HIPAA compliance achieved',
              ],
            }}
            ctaTitle="Transform Healthcare Delivery"
            ctaDescription="Partner with us to improve patient outcomes and operational efficiency"
          />
        );
      
      case 'financial-services':
        return (
          <IndustryPage
            onNavigate={handleNavigate}
            title="Financial Services"
            description="Driving innovation in banking, insurance, and fintech. We help financial institutions modernize operations, enhance security, and deliver exceptional digital experiences."
            heroImage="https://images.unsplash.com/photo-1733503747506-773e56e4078f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2MTk1MzUzN3ww&ixlib=rb-4.1.0&q=80&w=1080"
            challenges={[
              'Legacy system modernization and technical debt',
              'Regulatory compliance and risk management',
              'Cybersecurity and fraud prevention',
              'Meeting customer expectations for digital banking',
              'Competition from fintech startups',
              'Real-time payment processing and transaction security',
            ]}
            solutions={[
              {
                title: 'Digital Banking',
                description: 'Modern mobile and web banking platforms for seamless customer experiences.',
              },
              {
                title: 'Payment Solutions',
                description: 'Fast, secure payment processing and digital wallet integration.',
              },
              {
                title: 'Risk Analytics',
                description: 'AI-powered fraud detection and risk assessment systems.',
              },
              {
                title: 'RegTech Solutions',
                description: 'Automated compliance monitoring and reporting tools.',
              },
              {
                title: 'Blockchain',
                description: 'Secure, transparent transaction systems using distributed ledger technology.',
              },
              {
                title: 'Wealth Management',
                description: 'AI-driven investment advice and portfolio management platforms.',
              },
            ]}
            caseStudy={{
              client: 'National Banking Institution',
              challenge: 'Legacy banking systems unable to support modern digital banking requirements and real-time transactions.',
              solution: 'Comprehensive digital transformation including cloud migration, new mobile banking platform, and AI-powered fraud detection.',
              results: [
                '300% increase in mobile banking adoption',
                '50% reduction in fraud incidents',
                '60% faster transaction processing',
                '$2M annual cost savings',
                '4.8/5 customer satisfaction rating',
              ],
            }}
            ctaTitle="Innovate Your Financial Services"
            ctaDescription="Build the future of banking and financial technology with us"
          />
        );
      
      case 'retail':
        return (
          <IndustryPage
            onNavigate={handleNavigate}
            title="Retail & E-commerce"
            description="Creating seamless shopping experiences across all channels. We help retailers leverage technology to engage customers, optimize operations, and drive sales growth."
            heroImage="https://images.unsplash.com/photo-1760074124351-02f7673d08ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRhaWwlMjBzaG9wcGluZyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYxOTE1OTE3fDA&ixlib=rb-4.1.0&q=80&w=1080"
            challenges={[
              'Creating unified omnichannel customer experiences',
              'Inventory management and supply chain optimization',
              'Personalization at scale',
              'Competition from online-only retailers',
              'Managing customer data and privacy',
              'Adapting to changing consumer behaviors',
            ]}
            solutions={[
              {
                title: 'E-commerce Platforms',
                description: 'Scalable online stores with seamless checkout experiences.',
              },
              {
                title: 'Omnichannel Solutions',
                description: 'Unified commerce across online, mobile, and in-store channels.',
              },
              {
                title: 'Personalization Engine',
                description: 'AI-driven product recommendations and personalized marketing.',
              },
              {
                title: 'Inventory Intelligence',
                description: 'Real-time inventory tracking and demand forecasting.',
              },
              {
                title: 'Customer Analytics',
                description: 'Deep insights into shopping behavior and preferences.',
              },
              {
                title: 'POS Systems',
                description: 'Modern point-of-sale solutions for seamless transactions.',
              },
            ]}
            caseStudy={{
              client: 'Multi-Brand Retail Chain',
              challenge: 'Disconnected online and offline experiences leading to lost sales and poor customer satisfaction.',
              solution: 'Implemented unified commerce platform with real-time inventory, mobile app, and personalized marketing automation.',
              results: [
                '85% increase in online sales',
                '45% improvement in customer retention',
                '30% reduction in inventory costs',
                '20% increase in average order value',
                'Unified view of customers across all channels',
              ],
            }}
            ctaTitle="Revolutionize Your Retail Experience"
            ctaDescription="Create engaging shopping experiences that drive customer loyalty and sales"
          />
        );
      
      case 'manufacturing':
        return (
          <IndustryPage
            onNavigate={handleNavigate}
            title="Manufacturing"
            description="Driving Industry 4.0 and smart manufacturing. We help manufacturers optimize production, reduce costs, and build resilient supply chains through digital innovation."
            heroImage="https://images.unsplash.com/photo-1599580546605-a86af98dbdb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2MTk1MTExOXww&ixlib=rb-4.1.0&q=80&w=1080"
            challenges={[
              'Outdated legacy manufacturing systems',
              'Supply chain disruptions and visibility gaps',
              'Quality control and defect reduction',
              'Workforce skills gap for digital technologies',
              'Equipment maintenance and downtime',
              'Meeting sustainability and compliance requirements',
            ]}
            solutions={[
              {
                title: 'Smart Factory',
                description: 'IoT-enabled production floors with real-time monitoring and control.',
              },
              {
                title: 'Predictive Maintenance',
                description: 'AI-powered systems to prevent equipment failures and reduce downtime.',
              },
              {
                title: 'Supply Chain Optimization',
                description: 'End-to-end visibility and optimization of supply chain operations.',
              },
              {
                title: 'Quality Management',
                description: 'AI-driven quality control and defect detection systems.',
              },
              {
                title: 'Digital Twin',
                description: 'Virtual replicas of physical assets for simulation and optimization.',
              },
              {
                title: 'MES Integration',
                description: 'Manufacturing execution systems for production planning and tracking.',
              },
            ]}
            caseStudy={{
              client: 'Global Manufacturing Corporation',
              challenge: 'High production downtime and quality issues due to reactive maintenance and manual inspection processes.',
              solution: 'Deployed IoT sensors, predictive maintenance AI, and automated quality inspection systems.',
              results: [
                '35% reduction in unplanned downtime',
                '50% decrease in quality defects',
                '25% improvement in production efficiency',
                '$5M annual cost savings',
                'Real-time production visibility across all facilities',
              ],
            }}
            ctaTitle="Build Your Smart Factory"
            ctaDescription="Transform manufacturing operations with Industry 4.0 technologies"
          />
        );
      
      case 'contact':
        return <Contact onNavigate={handleNavigate} />;
      
      case 'careers':
        return <Careers onNavigate={handleNavigate} />;
      
      case 'client-onboarding':
        return <ClientOnboarding onNavigate={handleNavigate} />;
      
      // Employee Portal Routes
      case 'employee-portal-login':
        return <EmployeePortalLogin onNavigate={handleNavigate} onLogin={handleEmployeeLogin} />;
      
      case 'employee-portal-dashboard':
        return <EmployeeDashboard onNavigate={handleNavigate} onLogout={handleEmployeeLogout} userRole={employeeRole} />;
      
      case 'employee-portal-admin':
        return <AdminDashboard onNavigate={handleNavigate} onLogout={handleEmployeeLogout} />;
      
      case 'employee-timesheet':
        return <EmployeeTimesheet onNavigate={handleNavigate} userRole={employeeRole} />;
      
      case 'employee-leave':
        return <EmployeeLeave onNavigate={handleNavigate} userRole={employeeRole} />;
      
      case 'employee-tasks':
        return <EmployeeTasks onNavigate={handleNavigate} userRole={employeeRole} />;
      
      case 'employee-directory':
        return <EmployeeDirectory onNavigate={handleNavigate} userRole={employeeRole} />;
      
      case 'employee-profile':
        return <EmployeeProfile onNavigate={handleNavigate} userRole={employeeRole} />;
      
      case 'employee-payroll':
        return <EmployeePayroll onNavigate={handleNavigate} userRole={employeeRole} />;
      
      case 'employee-attendance':
        return <EmployeeAttendance onNavigate={handleNavigate} userRole={employeeRole} />;
      
      case 'employee-trainings':
        return <EmployeeTrainings onNavigate={handleNavigate} userRole={employeeRole} />;
      
      case 'employee-it-support':
        return <EmployeeITSupport onNavigate={handleNavigate} userRole={employeeRole} />;
      
      // Placeholder routes for features under development
      case 'employee-regularization':
        return <PlaceholderPage onNavigate={handleNavigate} userRole={employeeRole} currentPage="employee-regularization" title="Attendance Regularization" description="Request attendance corrections and regularizations" />;
      
      case 'employee-leave-balance':
        return <PlaceholderPage onNavigate={handleNavigate} userRole={employeeRole} currentPage="employee-leave-balance" title="Leave Balance" description="View your current leave balance and allocations" />;
      
      case 'employee-leave-history':
        return <PlaceholderPage onNavigate={handleNavigate} userRole={employeeRole} currentPage="employee-leave-history" title="Leave History" description="View your complete leave history" />;
      
      case 'employee-tax':
        return <PlaceholderPage onNavigate={handleNavigate} userRole={employeeRole} currentPage="employee-tax" title="Tax Declaration" description="Submit and manage your tax declarations" />;
      
      case 'employee-investment':
        return <PlaceholderPage onNavigate={handleNavigate} userRole={employeeRole} currentPage="employee-investment" title="Investment Proofs" description="Upload investment proofs for tax savings" />;
      
      case 'employee-goals':
        return <PlaceholderPage onNavigate={handleNavigate} userRole={employeeRole} currentPage="employee-goals" title="My Goals" description="Set and track your performance goals" />;
      
      case 'employee-performance':
        return <PlaceholderPage onNavigate={handleNavigate} userRole={employeeRole} currentPage="employee-performance" title="Performance Reviews" description="View and manage your performance reviews" />;
      
      case 'employee-feedback':
        return <PlaceholderPage onNavigate={handleNavigate} userRole={employeeRole} currentPage="employee-feedback" title="Feedback" description="Give and receive feedback" />;
      
      case 'employee-courses':
        return <PlaceholderPage onNavigate={handleNavigate} userRole={employeeRole} currentPage="employee-courses" title="Course Catalog" description="Browse available training courses" />;
      
      case 'employee-certifications':
        return <PlaceholderPage onNavigate={handleNavigate} userRole={employeeRole} currentPage="employee-certifications" title="Certifications" description="Manage your professional certifications" />;
      
      case 'employee-travel':
        return <PlaceholderPage onNavigate={handleNavigate} userRole={employeeRole} currentPage="employee-travel" title="Travel & Expense" description="Submit travel requests and expense claims" />;
      
      case 'employee-benefits':
        return <PlaceholderPage onNavigate={handleNavigate} userRole={employeeRole} currentPage="employee-benefits" title="Benefits" description="View and manage your employee benefits" />;
      
      case 'employee-documents':
        return <PlaceholderPage onNavigate={handleNavigate} userRole={employeeRole} currentPage="employee-documents" title="Documents" description="Access company documents and forms" />;
      
      case 'employee-team':
        return <PlaceholderPage onNavigate={handleNavigate} userRole={employeeRole} currentPage="employee-team" title="My Team" description="Manage and view your team members" />;
      
      case 'employee-approvals':
        return <PlaceholderPage onNavigate={handleNavigate} userRole={employeeRole} currentPage="employee-approvals" title="Approvals" description="Review and approve team requests" />;
      
      // Client Portal Routes
      case 'client-portal-login':
        return <ClientPortalLogin onNavigate={handleNavigate} onLogin={handleClientLogin} />;
      
      case 'client-portal-dashboard':
        return <ClientDashboard onNavigate={handleNavigate} onLogout={handleClientLogout} />;
      
      case 'client-portal-projects':
        return <ClientProjects onNavigate={handleNavigate} onLogout={handleClientLogout} />;
      
      case 'client-portal-invoices':
        return <ClientInvoices onNavigate={handleNavigate} onLogout={handleClientLogout} />;
      
      case 'client-portal-tickets':
        return <ClientTickets onNavigate={handleNavigate} onLogout={handleClientLogout} />;
      
      case 'client-portal-documents':
        return <ClientDocuments onNavigate={handleNavigate} onLogout={handleClientLogout} />;
      
      // Job Seeker Portal Routes
      case 'jobseeker-portal-login':
        return <JobSeekerPortalLogin onNavigate={handleNavigate} onLogin={handleJobSeekerLogin} />;
      
      case 'jobseeker-portal-dashboard':
        return <JobSeekerDashboard onNavigate={handleNavigate} onLogout={handleJobSeekerLogout} />;
      
      // Investor Portal Routes
      case 'investor-portal-login':
        return <InvestorPortalLogin onNavigate={handleNavigate} onLogin={handleInvestorLogin} />;
      
      case 'investor-portal-dashboard':
        return <InvestorDashboard onNavigate={handleNavigate} onLogout={handleInvestorLogout} />;
      
      // HR Portal Routes
      case 'hr-portal-login':
        return <HRPortalLogin onNavigate={handleNavigate} onLogin={handleHRLogin} />;
      
      case 'hr-portal-dashboard':
        return <HRDashboard onNavigate={handleNavigate} onLogout={handleHRLogout} />;
      
      // Company Portal Routes
      case 'company-portal-login':
        return <CompanyPortalLogin onNavigate={handleNavigate} onLogin={handleCompanyLogin} />;
      
      case 'company-portal-dashboard':
        return <CompanyDashboard onNavigate={handleNavigate} onLogout={handleCompanyLogout} />;
      
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  // Check if we're on a portal page
  const isPortalPage = currentPage.includes('portal') || currentPage.includes('employee-') || currentPage.includes('client-') || currentPage.includes('admin-') || currentPage.includes('jobseeker-') || currentPage.includes('investor-') || currentPage.includes('hr-') || currentPage.includes('company-');
  const showFloatingButtons = !isPortalPage;

  return (
    <div className="min-h-screen bg-white">
      {!isPortalPage && <Navigation currentPage={currentPage} onNavigate={handleNavigate} />}
      <main className={!isPortalPage ? 'pt-16 md:pt-20' : ''}>{renderPage()}</main>
      {!isPortalPage && <Footer onNavigate={handleNavigate} />}
      {showFloatingButtons && <FloatingPortalButtons onNavigate={handleNavigate} />}
      <Toaster />
    </div>
  );
}