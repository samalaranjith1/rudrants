import { ArrowRight, CheckCircle, TrendingUp, Users, Globe, Award, Sparkles, Building2, Quote, Star } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { GlassyCard } from '../ui/glassy-card';
import { motion } from 'motion/react';
import { ServicesShowcase } from '../ServicesShowcase';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const stats = [
    { label: 'Global Clients', value: '500+', icon: Globe },
    { label: 'Team Members', value: '10,000+', icon: Users },
    { label: 'Projects Delivered', value: '2,500+', icon: TrendingUp },
    { label: 'Industry Awards', value: '50+', icon: Award },
  ];

  const services = [
    {
      title: 'Cloud Services',
      description: 'Accelerate innovation with scalable cloud infrastructure and migration services.',
      page: 'cloud-services',
    },
    {
      title: 'Digital Transformation',
      description: 'Transform your business with cutting-edge digital solutions and strategies.',
      page: 'digital-transformation',
    },
    {
      title: 'Data & Analytics',
      description: 'Unlock insights with advanced data analytics and business intelligence.',
      page: 'data-analytics',
    },
    {
      title: 'Cybersecurity',
      description: 'Protect your business with comprehensive security solutions.',
      page: 'cybersecurity',
    },
    {
      title: 'Website Development',
      description: 'Build modern, responsive websites tailored to your business needs.',
      page: 'website-development',
    },
    {
      title: 'Mobile App Development',
      description: 'Create native and cross-platform mobile applications.',
      page: 'mobile-app-development',
    },
    {
      title: 'IT Staffing & Hiring',
      description: 'Access top tech talent with our resource augmentation services.',
      page: 'it-staffing',
    },
    {
      title: 'Background Verification',
      description: 'Comprehensive background checks and employee verification services.',
      page: 'background-verification',
    },
    {
      title: 'DevOps & CI/CD',
      description: 'Streamline development with DevOps practices and automation.',
      page: 'devops-services',
    },
    {
      title: 'QA & Testing',
      description: 'Ensure quality with comprehensive testing and QA services.',
      page: 'qa-testing',
    },
    {
      title: 'ERP/CRM Solutions',
      description: 'Implement and customize enterprise resource planning systems.',
      page: 'erp-crm',
    },
    {
      title: 'Blockchain Development',
      description: 'Build secure, decentralized applications and smart contracts.',
      page: 'blockchain',
    },
  ];

  const industries = [
    {
      name: 'Healthcare',
      description: 'Transforming patient care with innovative technology',
      page: 'healthcare',
    },
    {
      name: 'Financial Services',
      description: 'Enabling digital banking and fintech solutions',
      page: 'financial-services',
    },
    {
      name: 'Retail',
      description: 'Creating seamless omnichannel experiences',
      page: 'retail',
    },
    {
      name: 'Manufacturing',
      description: 'Driving Industry 4.0 and smart factories',
      page: 'manufacturing',
    },
    {
      name: 'Technology',
      description: 'Empowering tech companies to scale faster',
      page: 'technology',
    },
    {
      name: 'Education',
      description: 'Digital learning and campus management',
      page: 'education',
    },
    {
      name: 'Telecommunications',
      description: 'Network optimization and 5G solutions',
      page: 'telecommunications',
    },
    {
      name: 'Energy & Utilities',
      description: 'Smart grid and renewable energy tech',
      page: 'energy',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 text-white overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 -left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 -right-20 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full mb-6 shadow-lg">
                <Sparkles className="h-4 w-4 text-yellow-300" />
                <span className="text-sm">Industry Leading Solutions</span>
              </div>
              <h1 className="mb-6">
                Empowering Your Digital Future
              </h1>
              <p className="mb-8 text-blue-100 text-base md:text-lg">
                Partner with industry-leading experts to accelerate innovation, optimize operations, and drive sustainable growth in the digital age.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => onNavigate('client-onboarding')}
                  className="bg-white text-blue-600 hover:bg-blue-50 shadow-xl hover:shadow-2xl transition-all hover:scale-105"
                  size="lg"
                >
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  onClick={() => onNavigate('about')}
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white/10 backdrop-blur-sm"
                  size="lg"
                >
                  Learn More
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-pink-500 to-blue-500 rounded-2xl blur-2xl opacity-30"></div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1709715357520-5e1047a2b691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nfGVufDF8fHx8MTc2MTk4NTk2NXww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Business team collaboration"
                  className="relative rounded-2xl shadow-2xl w-full border-4 border-white/20"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <GlassyCard 
                  key={index} 
                  gradient="blue" 
                  hover={false}
                  delay={index * 0.1}
                  className="p-4 md:p-6"
                >
                  <div className="text-center">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-xl inline-flex mb-3 shadow-lg">
                      <Icon className="h-6 w-6 md:h-8 md:w-8 text-white" />
                    </div>
                    <div className="text-blue-600 mb-1">{stat.value}</div>
                    <div className="text-gray-600 text-sm md:text-base">{stat.label}</div>
                  </div>
                </GlassyCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-purple-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12 md:mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full mb-4 shadow-lg">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm">Our Services</span>
            </div>
            <h2 className="mb-4">Comprehensive Technology Solutions</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Drive your business forward with our expert solutions
            </p>
          </motion.div>
          <ServicesShowcase onNavigate={onNavigate} />
        </div>
      </section>

      {/* Projects Completed Section */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-orange-50 via-white to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12 md:mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-600 to-yellow-600 text-white px-4 py-2 rounded-full mb-4 shadow-lg">
              <Building2 className="h-4 w-4" />
              <span className="text-sm">Success Stories</span>
            </div>
            <h2 className="mb-4">Featured Projects</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Delivering transformative solutions to global enterprises
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {[
              {
                title: 'Global Cloud Migration',
                client: 'Fortune 500 Retailer',
                industry: 'Retail',
                image: 'https://images.unsplash.com/photo-1718630732291-3bc8de36b030?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwY2VudGVyJTIwY2xvdWQlMjBpbmZyYXN0cnVjdHVyZXxlbnwxfHx8fDE3NzQ2NjQ3MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                description: 'Migrated 500+ applications to AWS, reducing infrastructure costs by 40% while improving scalability.',
                technologies: ['AWS', 'Kubernetes', 'Terraform', 'Docker'],
                results: ['40% cost reduction', '99.99% uptime', '3x faster deployment'],
              },
              {
                title: 'Digital Banking Platform',
                client: 'Leading Financial Institution',
                industry: 'Banking',
                image: 'https://images.unsplash.com/photo-1758874385321-c986fb36d653?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiYW5raW5nJTIwZmludGVjaCUyMGRpZ2l0YWx8ZW58MXx8fHwxNzc0NjY0NzI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                description: 'Built a modern, secure digital banking platform serving 5M+ users with advanced fintech capabilities.',
                technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
                results: ['5M+ active users', '50% faster transactions', '4.8/5 user rating'],
              },
              {
                title: 'AI-Powered Healthcare System',
                client: 'National Healthcare Provider',
                industry: 'Healthcare',
                image: 'https://images.unsplash.com/photo-1758691463610-3c2ecf5fb3fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwdGVjaG5vbG9neSUyMG1lZGljYWx8ZW58MXx8fHwxNzc0NTQ2MzI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                description: 'Implemented AI-driven patient management system improving diagnosis accuracy and operational efficiency.',
                technologies: ['Python', 'TensorFlow', 'Azure', 'FHIR'],
                results: ['30% faster diagnosis', '25% efficiency gain', 'HIPAA compliant'],
              },
              {
                title: 'Enterprise ERP Transformation',
                client: 'Global Manufacturing Giant',
                industry: 'Manufacturing',
                image: 'https://images.unsplash.com/photo-1762341118954-d0ce391674d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBvZmZpY2UlMjB0ZWNobm9sb2d5JTIwc3VjY2Vzc3xlbnwxfHx8fDE3NzQ2NjQ3MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                description: 'Deployed SAP S/4HANA across 50+ locations in 20 countries, streamlining global operations.',
                technologies: ['SAP S/4HANA', 'Fiori', 'ABAP', 'Integration Suite'],
                results: ['20+ countries', '50+ locations', '60% process improvement'],
              },
            ].map((project, index) => (
              <GlassyCard
                key={index}
                gradient={index % 2 === 0 ? 'orange' : 'yellow'}
                delay={index * 0.1}
                className="overflow-hidden group"
              >
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm text-gray-700 shadow-md">
                    {project.industry}
                  </div>
                </div>
                <div className="p-5 md:p-6">
                  <h3 className="mb-2 text-gray-800">{project.title}</h3>
                  <p className="text-sm text-blue-600 mb-3">{project.client}</p>
                  <p className="text-gray-600 mb-4 text-sm md:text-base">{project.description}</p>
                  
                  <div className="mb-4">
                    <p className="text-xs text-gray-500 mb-2">Technologies Used:</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="bg-gradient-to-r from-orange-100 to-yellow-100 text-orange-700 px-2 py-1 rounded-md text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-4 mb-4">
                    <p className="text-xs text-gray-500 mb-2">Key Results:</p>
                    <div className="space-y-1">
                      {project.results.map((result, resultIndex) => (
                        <div key={resultIndex} className="flex items-center gap-2">
                          <CheckCircle className="h-3 w-3 text-green-600 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{result}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => onNavigate('about')}
                    className="text-orange-600 hover:text-orange-700 flex items-center group/btn w-full justify-center py-2 text-sm md:text-base font-medium border-t border-gray-100 mt-2 pt-3 transition-colors"
                  >
                    Learn More 
                    <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </GlassyCard>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Button
              onClick={() => onNavigate('about')}
              variant="outline"
              size="lg"
              className="border-2 border-orange-600 text-orange-600 hover:bg-orange-50"
            >
              View All Case Studies
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-pink-50 via-white to-purple-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-600 to-purple-600 text-white px-4 py-2 rounded-full mb-4 shadow-lg">
              <Quote className="h-4 w-4" />
              <span className="text-sm">Client Testimonials</span>
            </div>
            <h2 className="mb-4">What Our Clients Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Trusted by leading organizations worldwide
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                name: 'Sarah Johnson',
                position: 'Chief Technology Officer',
                company: 'GlobalRetail Corp',
                image: 'https://images.unsplash.com/photo-1758599543111-a7ed48b8ad2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBDRU8lMjBleGVjdXRpdmUlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0NjY0NzI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                testimonial: 'TechVista transformed our entire cloud infrastructure in record time. Their expertise and professionalism exceeded our expectations. The migration was seamless and we saw immediate cost savings.',
                rating: 5,
              },
              {
                name: 'Michael Chen',
                position: 'CEO',
                company: 'FinanceHub International',
                image: 'https://images.unsplash.com/photo-1758518727888-ffa196002e59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGV4ZWN1dGl2ZSUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDY1NjIwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                testimonial: 'Working with TechVista on our digital banking platform was a game-changer. They delivered a world-class solution that has revolutionized how we serve our customers. Truly exceptional partners.',
                rating: 5,
              },
              {
                name: 'Dr. Emily Rodriguez',
                position: 'VP of Technology',
                company: 'MediCare Health Systems',
                image: 'https://images.unsplash.com/photo-1758599543154-76ec1c4257df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGxlYWRlciUyMHByb2Zlc3Npb25hbCUyMG1hbGV8ZW58MXx8fHwxNzc0NjY0NzI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                testimonial: 'The AI-powered healthcare system TechVista implemented has significantly improved our operational efficiency and patient care quality. Their team\'s deep understanding of healthcare regulations was invaluable.',
                rating: 5,
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassyCard
                  gradient={index % 3 === 0 ? 'pink' : index % 3 === 1 ? 'purple' : 'blue'}
                  delay={index * 0.1}
                  hover={false}
                  className="h-full p-6 md:p-8"
                >
                  <div className="flex flex-col h-full">
                    {/* Quote Icon */}
                    <div className="mb-4">
                      <div className="bg-gradient-to-br from-pink-500 to-purple-600 p-3 rounded-xl inline-flex shadow-lg">
                        <Quote className="h-6 w-6 text-white" />
                      </div>
                    </div>

                    {/* Star Rating */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>

                    {/* Testimonial Text */}
                    <p className="text-gray-700 mb-6 flex-1 italic text-sm md:text-base">
                      "{testimonial.testimonial}"
                    </p>

                    {/* Client Info */}
                    <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
                      <div className="relative">
                        <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full blur opacity-30"></div>
                        <ImageWithFallback
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="relative h-12 w-12 rounded-full object-cover border-2 border-white shadow-md"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-800">{testimonial.name}</p>
                        <p className="text-sm text-gray-600">{testimonial.position}</p>
                        <p className="text-sm text-blue-600">{testimonial.company}</p>
                      </div>
                    </div>
                  </div>
                </GlassyCard>
              </motion.div>
            ))}
          </div>

          {/* Additional Testimonial Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 md:mt-16"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {[
                { value: '98%', label: 'Client Satisfaction' },
                { value: '4.9/5', label: 'Average Rating' },
                { value: '95%', label: 'Client Retention' },
                { value: '500+', label: 'Happy Clients' },
              ].map((stat, index) => (
                <GlassyCard
                  key={index}
                  gradient="purple"
                  hover={false}
                  delay={index * 0.05}
                  className="p-4 md:p-6 text-center"
                >
                  <div className="text-purple-600 mb-1">{stat.value}</div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                </GlassyCard>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-green-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12 md:mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-blue-600 text-white px-4 py-2 rounded-full mb-4 shadow-lg">
              <Globe className="h-4 w-4" />
              <span className="text-sm">Industries</span>
            </div>
            <h2 className="mb-4">Industries We Serve</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Deep industry expertise across multiple sectors
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {industries.map((industry, index) => (
              <GlassyCard
                key={index}
                gradient={index % 3 === 0 ? 'green' : index % 3 === 1 ? 'blue' : 'purple'}
                delay={index * 0.05}
                className="cursor-pointer p-5 md:p-6"
                onClick={() => onNavigate(industry.page)}
              >
                <div className="flex flex-col h-full">
                  <h3 className="mb-2 text-gray-800">{industry.name}</h3>
                  <p className="text-gray-600 text-sm md:text-base">{industry.description}</p>
                </div>
              </GlassyCard>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full mb-6 shadow-lg">
                  <Award className="h-4 w-4" />
                  <span className="text-sm">Why Choose Us</span>
                </div>
                <h2 className="mb-6">Why Choose TechVista?</h2>
              </motion.div>
              <div className="space-y-3 md:space-y-4">
                {[
                  {
                    title: 'Proven Expertise',
                    description: 'Over 20 years of experience delivering complex technology solutions',
                  },
                  {
                    title: 'Global Reach',
                    description: 'Presence in 50+ countries with local expertise and global capabilities',
                  },
                  {
                    title: 'Innovation First',
                    description: 'Cutting-edge solutions leveraging AI, cloud, and emerging technologies',
                  },
                  {
                    title: 'Client-Centric',
                    description: 'Dedicated to understanding and solving your unique business challenges',
                  },
                ].map((item, index) => (
                  <GlassyCard
                    key={index}
                    gradient="blue"
                    delay={index * 0.1}
                    hover={false}
                    className="p-4 md:p-5"
                  >
                    <div className="flex items-start gap-3">
                      <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-2 rounded-lg flex-shrink-0">
                        <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="mb-1 text-gray-800">{item.title}</h4>
                        <p className="text-gray-600 text-sm md:text-base">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </GlassyCard>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1599580546605-a86af98dbdb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2MTk1MTExOXww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Modern office technology"
                  className="rounded-2xl shadow-2xl w-full border-4 border-white/50"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 md:py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 text-white overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-64 h-64 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full mb-6 shadow-lg">
              <Sparkles className="h-4 w-4 text-yellow-300" />
              <span className="text-sm">Let's Get Started</span>
            </div>
            <h2 className="mb-6">Ready to Transform Your Business?</h2>
            <p className="mb-8 text-blue-100 text-base md:text-lg max-w-2xl mx-auto">
              Let's discuss how we can help you achieve your digital transformation goals
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Button
                  onClick={() => onNavigate('client-onboarding')}
                  className="bg-white text-blue-600 hover:bg-blue-50 shadow-xl"
                  size="lg"
                >
                  Start Your Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Button
                  onClick={() => onNavigate('contact')}
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white/10 backdrop-blur-sm"
                  size="lg"
                >
                  Contact Us
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}