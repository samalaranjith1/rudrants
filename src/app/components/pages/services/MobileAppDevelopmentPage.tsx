import { CheckCircle, ArrowRight, Smartphone, Apple, Monitor, Zap, Shield, Users, Star, TrendingUp } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent } from '../../ui/card';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../ui/accordion';

interface MobileAppDevelopmentPageProps {
  onNavigate: (page: string) => void;
}

export function MobileAppDevelopmentPage({ onNavigate }: MobileAppDevelopmentPageProps) {
  const platforms = [
    {
      icon: Apple,
      title: 'iOS Development',
      description: 'Native iPhone and iPad apps using Swift and SwiftUI',
      features: ['App Store optimization', 'Apple Watch integration', 'iCloud sync', 'Apple Pay integration'],
    },
    {
      icon: Monitor,
      title: 'Android Development',
      description: 'Native Android apps using Kotlin and Jetpack Compose',
      features: ['Google Play optimization', 'Material Design', 'Firebase integration', 'Google Pay support'],
    },
    {
      icon: Smartphone,
      title: 'Cross-Platform',
      description: 'Single codebase for both iOS and Android',
      features: ['React Native', 'Flutter', 'Cost-effective', 'Faster time to market'],
    },
  ];

  const appTypes = [
    {
      type: 'Consumer Apps',
      examples: ['Social networking', 'E-commerce', 'Entertainment', 'Lifestyle'],
      icon: Users,
    },
    {
      type: 'Enterprise Apps',
      examples: ['Employee portals', 'Field service', 'Productivity', 'Communication'],
      icon: Shield,
    },
    {
      type: 'On-Demand Apps',
      examples: ['Food delivery', 'Ride sharing', 'Home services', 'Healthcare'],
      icon: Zap,
    },
    {
      type: 'IoT & Wearables',
      examples: ['Smart home', 'Fitness tracking', 'Health monitoring', 'Connected devices'],
      icon: Star,
    },
  ];

  const developmentProcess = [
    {
      phase: 'Strategy & Planning',
      duration: '1-2 weeks',
      activities: [
        'Market research and competitor analysis',
        'User persona development',
        'Feature prioritization',
        'Technical architecture design',
        'Budget and timeline planning',
      ],
    },
    {
      phase: 'UX/UI Design',
      duration: '2-3 weeks',
      activities: [
        'Wireframing and user flows',
        'Interactive prototypes',
        'Visual design and branding',
        'Design system creation',
        'User testing and iterations',
      ],
    },
    {
      phase: 'Development',
      duration: '8-16 weeks',
      activities: [
        'Sprint-based development',
        'Backend API development',
        'Frontend implementation',
        'Third-party integrations',
        'Regular demos and feedback',
      ],
    },
    {
      phase: 'Testing & QA',
      duration: '2-3 weeks',
      activities: [
        'Functional testing',
        'Performance testing',
        'Security testing',
        'Device compatibility testing',
        'Beta testing program',
      ],
    },
    {
      phase: 'Launch & Support',
      duration: 'Ongoing',
      activities: [
        'App store submission',
        'Marketing assets preparation',
        'User onboarding optimization',
        'Monitoring and analytics',
        'Continuous updates',
      ],
    },
  ];

  const keyFeatures = [
    'Push notifications',
    'Real-time chat',
    'Social media integration',
    'Payment gateway',
    'Geolocation services',
    'Photo/video capture',
    'Offline mode',
    'In-app purchases',
    'Analytics dashboard',
    'Multi-language support',
    'Biometric authentication',
    'Cloud synchronization',
  ];

  const technologies = {
    'Native iOS': ['Swift', 'SwiftUI', 'UIKit', 'Core Data', 'Combine', 'ARKit'],
    'Native Android': ['Kotlin', 'Jetpack Compose', 'Room', 'Coroutines', 'Hilt', 'CameraX'],
    'Cross-Platform': ['React Native', 'Flutter', 'Expo', 'Ionic', 'Xamarin'],
    'Backend': ['Node.js', 'Python', 'Firebase', 'AWS Amplify', 'GraphQL', 'REST APIs'],
    'Database': ['PostgreSQL', 'MongoDB', 'Firestore', 'Realm', 'SQLite'],
    'DevOps': ['CI/CD pipelines', 'Fastlane', 'TestFlight', 'Firebase App Distribution'],
  };

  const caseStudies = [
    {
      title: 'Fitness & Wellness App',
      client: 'HealthTech Startup',
      challenge: 'Create an engaging fitness app with personalized workout plans and real-time tracking.',
      solution: 'Built a native iOS and Android app with AI-powered workout recommendations, video tutorials, and social features.',
      metrics: [
        '500K+ downloads in 6 months',
        '4.8★ average rating',
        '70% user retention after 30 days',
        'Featured in App Store',
      ],
      tech: ['React Native', 'Node.js', 'MongoDB', 'AWS'],
    },
    {
      title: 'Food Delivery Platform',
      client: 'Restaurant Chain',
      challenge: 'Build a comprehensive food ordering system with real-time tracking and multiple payment options.',
      solution: 'Developed separate apps for customers, restaurants, and delivery drivers with real-time order tracking.',
      metrics: [
        '100K+ monthly active users',
        '30% increase in orders',
        'Average 20-minute delivery time',
        '$2M+ monthly GMV',
      ],
      tech: ['Flutter', 'Python', 'PostgreSQL', 'Google Maps'],
    },
  ];

  const faqs = [
    {
      question: 'Should I build a native app or cross-platform app?',
      answer: 'It depends on your requirements. Native apps offer the best performance and access to platform-specific features, ideal for complex apps. Cross-platform (React Native, Flutter) is more cost-effective and faster to market, perfect for MVPs and apps with standard features. We help you choose based on your specific needs.',
    },
    {
      question: 'How much does it cost to develop a mobile app?',
      answer: 'Costs vary widely based on complexity. A simple app might cost $25,000-$50,000, while complex apps with advanced features can range from $100,000-$300,000+. We provide detailed estimates after understanding your requirements during the discovery phase.',
    },
    {
      question: 'How long does it take to develop a mobile app?',
      answer: 'A basic app typically takes 3-4 months, while complex apps can take 6-12 months. The timeline depends on features, platforms, design complexity, and integrations. We use agile methodology with regular releases to get your app to market faster.',
    },
    {
      question: 'Do you handle app store submissions?',
      answer: 'Yes, we manage the entire submission process for both Apple App Store and Google Play Store, including preparing screenshots, descriptions, and handling review processes. We also help with App Store Optimization (ASO) to improve discoverability.',
    },
    {
      question: 'What about app maintenance and updates?',
      answer: 'We offer comprehensive maintenance packages including bug fixes, OS updates, security patches, feature enhancements, and performance monitoring. Regular updates are crucial for maintaining user satisfaction and app store rankings.',
    },
    {
      question: 'Can you integrate with existing systems?',
      answer: 'Absolutely! We have extensive experience integrating mobile apps with various systems including CRMs, ERPs, payment gateways, third-party APIs, and legacy systems. We ensure seamless data flow between your app and existing infrastructure.',
    },
  ];

  const pricingPackages = [
    {
      name: 'MVP Launch',
      price: '$25,000 - $50,000',
      duration: '3-4 months',
      ideal: 'Startups & new products',
      includes: [
        'One platform (iOS or Android)',
        'Core features only',
        'Basic UI/UX design',
        'Backend development',
        'App store submission',
        '2 months support',
      ],
    },
    {
      name: 'Full Product',
      price: '$50,000 - $150,000',
      duration: '4-6 months',
      ideal: 'Growing businesses',
      includes: [
        'Both iOS and Android',
        'Advanced features',
        'Custom UI/UX design',
        'API integrations',
        'Admin dashboard',
        'Analytics integration',
        '6 months support',
      ],
      popular: true,
    },
    {
      name: 'Enterprise Solution',
      price: 'Custom Quote',
      duration: '6-12+ months',
      ideal: 'Large organizations',
      includes: [
        'Multi-platform deployment',
        'Complex integrations',
        'Dedicated team',
        'Advanced security',
        'Scalable infrastructure',
        'SLA guarantee',
        '12 months support',
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                <span className="flex items-center gap-2">
                  <Smartphone className="h-4 w-4" />
                  Mobile Development
                </span>
              </div>
              <h1 className="mb-6">
                Transform Ideas Into Powerful Mobile Apps
              </h1>
              <p className="text-blue-100 mb-8 text-lg">
                Launch your mobile app with confidence. We create intuitive, high-performance iOS and Android applications that users love and businesses trust.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button
                  onClick={() => onNavigate('client-onboarding')}
                  className="bg-white text-purple-600 hover:bg-blue-50"
                  size="lg"
                >
                  Start Your App <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  onClick={() => onNavigate('contact')}
                  variant="outline"
                  className="border-white bg-transparent text-white hover:bg-white/10"
                  size="lg"
                >
                  See Our Work
                </Button>
              </div>
              <div className="grid grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold mb-1">300+</div>
                  <div className="text-sm text-blue-200">Apps Launched</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-1">50M+</div>
                  <div className="text-sm text-blue-200">Downloads</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-1">4.7★</div>
                  <div className="text-sm text-blue-200">Avg Rating</div>
                </div>
              </div>
            </div>
            <div className="hidden lg:block">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1551650975-87deedd944c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NjE5OTE3NjF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Mobile app development"
                className="rounded-lg shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Multi-Platform Excellence</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We build apps for every platform with native quality and performance
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {platforms.map((platform, index) => {
              const Icon = platform.icon;
              return (
                <Card key={index} className="border-2 hover:border-purple-300 hover:shadow-xl transition-all">
                  <CardContent className="p-8 text-center">
                    <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Icon className="h-8 w-8 text-purple-600" />
                    </div>
                    <h3 className="mb-3">{platform.title}</h3>
                    <p className="text-gray-600 mb-6">{platform.description}</p>
                    <ul className="space-y-2 text-left">
                      {platform.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-purple-600 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* App Types */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Apps We Build</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From consumer apps to enterprise solutions, we cover all categories
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {appTypes.map((app, index) => {
              const Icon = app.icon;
              return (
                <Card key={index}>
                  <CardContent className="p-6">
                    <Icon className="h-10 w-10 text-purple-600 mb-4" />
                    <h3 className="mb-4">{app.type}</h3>
                    <ul className="space-y-2">
                      {app.examples.map((example, i) => (
                        <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                          <div className="h-1.5 w-1.5 bg-purple-600 rounded-full" />
                          {example}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Our Development Process</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Agile methodology with transparency and collaboration at every step
            </p>
          </div>
          <div className="space-y-6">
            {developmentProcess.map((process, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-6 gap-6">
                    <div className="md:col-span-2">
                      <div className="flex items-baseline gap-3 mb-2">
                        <span className="text-2xl font-bold text-purple-600">{index + 1}</span>
                        <h3>{process.phase}</h3>
                      </div>
                      <span className="text-sm text-gray-500">{process.duration}</span>
                    </div>
                    <div className="md:col-span-4">
                      <ul className="grid sm:grid-cols-2 gap-3">
                        {process.activities.map((activity, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-purple-600 flex-shrink-0 mt-1" />
                            <span className="text-sm text-gray-700">{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Technology Stack</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Modern tools and frameworks for robust, scalable mobile applications
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(technologies).map(([category, techs], index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <h3 className="mb-4 text-purple-600">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {techs.map((tech, i) => (
                      <span
                        key={i}
                        className="bg-purple-50 text-purple-700 px-3 py-1.5 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Features We Integrate</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Powerful features to make your app stand out
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {keyFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-50 hover:bg-purple-50 border border-gray-200 hover:border-purple-200 rounded-lg p-4 flex items-center gap-3 transition-all"
              >
                <CheckCircle className="h-5 w-5 text-purple-600 flex-shrink-0" />
                <span className="text-gray-700">{feature}</span>
              </div>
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
              Apps we've built that are making a real impact
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            {caseStudies.map((study, index) => (
              <Card key={index} className="overflow-hidden">
                <CardContent className="p-8">
                  <h3 className="mb-2">{study.title}</h3>
                  <p className="text-purple-600 mb-6">{study.client}</p>
                  
                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="text-sm uppercase text-gray-500 mb-2">Challenge</h4>
                      <p className="text-gray-700">{study.challenge}</p>
                    </div>
                    <div>
                      <h4 className="text-sm uppercase text-gray-500 mb-2">Solution</h4>
                      <p className="text-gray-700">{study.solution}</p>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4 mb-6">
                    <h4 className="text-sm uppercase text-gray-500 mb-3">Key Metrics</h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {study.metrics.map((metric, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <TrendingUp className="h-4 w-4 text-purple-600 flex-shrink-0 mt-1" />
                          <span className="text-sm font-medium text-gray-900">{metric}</span>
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
            <h2 className="mb-4">Investment Packages</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Transparent pricing tailored to your project scope
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {pricingPackages.map((pkg, index) => (
              <Card
                key={index}
                className={`relative ${
                  pkg.popular ? 'border-2 border-purple-600 shadow-xl' : ''
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-purple-600 text-white px-4 py-1 rounded-full text-sm">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardContent className="p-8">
                  <h3 className="mb-2">{pkg.name}</h3>
                  <div className="mb-2">
                    <span className="text-2xl font-bold text-gray-900">{pkg.price}</span>
                  </div>
                  <p className="text-sm text-gray-500 mb-4">{pkg.duration}</p>
                  <p className="text-purple-600 mb-6">{pkg.ideal}</p>
                  <ul className="space-y-3 mb-8">
                    {pkg.includes.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-purple-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    onClick={() => onNavigate('client-onboarding')}
                    className={`w-full ${
                      pkg.popular
                        ? 'bg-purple-600 text-white hover:bg-purple-700'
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
              Common questions about mobile app development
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
      <section className="py-20 bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6">Let's Build Your App Together</h2>
          <p className="mb-8 text-blue-100 text-lg">
            From concept to App Store, we'll guide you every step of the way
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => onNavigate('client-onboarding')}
              className="bg-white text-purple-600 hover:bg-blue-50"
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
              Talk to Our Experts
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
