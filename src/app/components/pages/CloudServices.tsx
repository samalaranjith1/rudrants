import { Cloud, Server, Shield, Zap, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface CloudServicesProps {
  onNavigate: (page: string) => void;
}

export function CloudServices({ onNavigate }: CloudServicesProps) {
  const offerings = [
    {
      icon: Cloud,
      title: 'Cloud Migration',
      description: 'Seamlessly migrate your applications and data to the cloud with minimal disruption.',
    },
    {
      icon: Server,
      title: 'Infrastructure Management',
      description: 'Optimize and manage your cloud infrastructure for peak performance and cost efficiency.',
    },
    {
      icon: Shield,
      title: 'Cloud Security',
      description: 'Comprehensive security solutions to protect your cloud assets and data.',
    },
    {
      icon: Zap,
      title: 'Cloud Optimization',
      description: 'Maximize ROI with continuous monitoring and optimization of cloud resources.',
    },
    {
      icon: Server,
      title: 'DevOps & CI/CD',
      description: 'Automate software delivery with CI/CD pipelines, Infrastructure as Code, container orchestration, and observability.',
    },
  ];

  const cloudPlatforms = [
    {
      name: 'AWS',
      fullName: 'Amazon Web Services',
      services: [
        'EC2, S3, Lambda, RDS',
        'CloudFormation & Terraform',
        'AWS Well-Architected Framework',
        'Cost Optimization & FinOps',
        'Security & Compliance (IAM, KMS)',
        'Migration & Modernization',
      ],
    },
    {
      name: 'Azure',
      fullName: 'Microsoft Azure',
      services: [
        'Virtual Machines, Storage, Functions',
        'Azure DevOps & CI/CD',
        'Active Directory Integration',
        'Azure Kubernetes Service (AKS)',
        'AI & Machine Learning Services',
        'Hybrid Cloud Solutions',
      ],
    },
    {
      name: 'GCP',
      fullName: 'Google Cloud Platform',
      services: [
        'Compute Engine, Cloud Storage',
        'BigQuery & Data Analytics',
        'Kubernetes Engine (GKE)',
        'AI/ML Platform & TensorFlow',
        'Cloud Functions & App Engine',
        'Firebase & Mobile Development',
      ],
    },
  ];

  const additionalServices = [
    'Cloud Architecture Design & Review',
    'Containerization & Kubernetes',
    'Serverless Architecture',
    'Database Migration & Management',
    'Cloud Backup & Disaster Recovery',
    'Cloud Cost Management & FinOps',
    'Multi-Cloud & Hybrid Cloud Strategy',
    'Cloud Native Application Development',
    'Microservices Architecture',
    'API Gateway & Management',
    'Cloud Monitoring & Observability',
    'Cloud Governance & Compliance',
  ];

  const benefits = [
    'Reduced infrastructure costs by up to 40%',
    'Improved scalability and flexibility',
    'Enhanced disaster recovery capabilities',
    '99.99% uptime SLA',
    '24/7 expert support',
    'Multi-cloud and hybrid cloud expertise',
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="mb-6">Cloud & DevOps Engineering</h1>
              <p className="text-blue-100 mb-8">
                Build and operate secure, scalable cloud platforms with migration, containerization, CI/CD, infrastructure automation, and ongoing optimization.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => onNavigate('client-onboarding')}
                  className="bg-white text-blue-600 hover:bg-blue-50"
                  size="lg"
                >
                  Get Started
                </Button>
                <Button
                  onClick={() => onNavigate('contact')}
                  variant="outline"
                  className="border-white bg-transparent text-white hover:bg-white/10"
                  size="lg"
                >
                  Contact Us
                </Button>
              </div>
            </div>
            <div className="hidden lg:block">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1744868562210-fffb7fa882d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMGNvbXB1dGluZyUyMHNlcnZlcnxlbnwxfHx8fDE3NjE5NTY5NDl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Cloud computing infrastructure"
                className="rounded-lg shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service Offerings */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Cloud & DevOps Offerings</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive cloud solutions tailored to your business needs
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {offerings.map((offering, index) => {
              const Icon = offering.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <Icon className="h-12 w-12 text-blue-600 mb-4" />
                    <h3 className="mb-3">{offering.title}</h3>
                    <p className="text-gray-600">{offering.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="mb-6">Benefits of Our Cloud Services</h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYxOTkxNzYxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Cloud technology"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Cloud Platforms Detail Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Cloud Platform Expertise</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Deep expertise across all major cloud platforms with certified professionals
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {cloudPlatforms.map((platform, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <div className="bg-blue-600 text-white px-4 py-2 rounded-lg inline-block mb-2">
                      {platform.name}
                    </div>
                    <h3 className="text-gray-900">{platform.fullName}</h3>
                  </div>
                  <ul className="space-y-3">
                    {platform.services.map((service, sIndex) => (
                      <li key={sIndex} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600">{service}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Comprehensive Cloud Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              End-to-end cloud solutions covering every aspect of your cloud journey
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {additionalServices.map((service, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all flex items-center"
              >
                <CheckCircle className="h-5 w-5 text-blue-600 mr-3 flex-shrink-0" />
                <span className="text-gray-700">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6">Ready to Move to the Cloud?</h2>
          <p className="mb-8 text-blue-100">
            Let our cloud experts help you design and implement the perfect cloud strategy
          </p>
          <Button
            onClick={() => onNavigate('client-onboarding')}
            className="bg-white text-blue-600 hover:bg-blue-50"
            size="lg"
          >
            Start Your Cloud Journey <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}