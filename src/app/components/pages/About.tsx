import { Target, Eye, Heart, Award, Users, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Button } from '../ui/button';
import { SampleContentNotice } from '../SampleContentNotice';

interface AboutProps {
  onNavigate: (page: string) => void;
}

export function About({ onNavigate }: AboutProps) {
  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for excellence in everything we do, delivering exceptional quality and results.',
    },
    {
      icon: Heart,
      title: 'Integrity',
      description: 'We operate with transparency, honesty, and ethical practices in all our engagements.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'We believe in the power of teamwork and strong partnerships with our clients.',
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'We continuously innovate to stay ahead and provide cutting-edge solutions.',
    },
  ];

  const milestones = [
    { year: '2003', event: 'Rudrants Founded' },
    { year: '2010', event: 'Expanded to 20 Countries' },
    { year: '2015', event: 'Reached 5,000 Employees' },
    { year: '2020', event: 'Launched AI Division' },
    { year: '2025', event: '10,000+ Team Members Globally' },
  ];

  const leadership = [
    {
      name: 'Sarah Johnson',
      role: 'Chief Executive Officer',
      image: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MTkyNTY2M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Michael Chen',
      role: 'Chief Technology Officer',
      image: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MTkyNTY2M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Chief Operating Officer',
      image: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MTkyNTY2M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'David Patel',
      role: 'Chief Financial Officer',
      image: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MTkyNTY2M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-6">About Rudrants</h1>
          <p className="text-blue-100 max-w-3xl mx-auto">
            We are a global technology consulting and services company, empowering businesses to navigate their digital transformation journey with confidence.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <SampleContentNotice>
          The company history, milestones, team size, and leadership profiles on this page are examples pending verification.
        </SampleContentNotice>
      </div>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <Card>
              <CardContent className="p-8">
                <Eye className="h-12 w-12 text-blue-600 mb-4" />
                <h2 className="mb-4">Our Vision</h2>
                <p className="text-gray-600">
                  To be the world's most trusted partner in digital transformation, enabling organizations to achieve sustainable growth and create lasting impact through innovative technology solutions.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-8">
                <Target className="h-12 w-12 text-blue-600 mb-4" />
                <h2 className="mb-4">Our Mission</h2>
                <p className="text-gray-600">
                  To deliver exceptional value to our clients by combining deep industry expertise, cutting-edge technology, and a commitment to excellence in every engagement we undertake.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Founded in 2003, Rudrants began with a simple vision: to help businesses harness the power of technology to achieve their goals. What started as a small consulting firm has grown into a global powerhouse serving Fortune 500 companies across six continents.
              </p>
              <p className="text-gray-600 mb-4">
                Over the past two decades, we've been at the forefront of every major technology shift—from cloud computing and big data to artificial intelligence and quantum computing. Our success is built on unwavering commitment to our clients and our people.
              </p>
              <p className="text-gray-600">
                Today, with over 10,000 professionals worldwide, we continue to push the boundaries of what's possible, helping organizations navigate complexity and emerge stronger in the digital age.
              </p>
            </div>
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1709715357520-5e1047a2b691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nfGVufDF8fHx8MTc2MTk4NTk2NXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Team collaboration"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Our Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index}>
                  <CardContent className="p-6 text-center">
                    <Icon className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h3 className="mb-3">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Our Journey</h2>
            <p className="text-gray-600">Illustrative milestones; confirm dates and company figures before publication.</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex items-center gap-6">
                  <div className="bg-blue-600 text-white px-6 py-3 rounded-lg min-w-[100px] text-center">
                    {milestone.year}
                  </div>
                  <div className="flex-1 bg-white p-6 rounded-lg shadow-sm">
                    <p className="text-gray-700">{milestone.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Our Leadership</h2>
            <p className="text-gray-600">Sample profiles; replace names and portraits with approved team information.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((leader, index) => (
              <Card key={index} className="overflow-hidden">
                <ImageWithFallback
                  src={leader.image}
                  alt={leader.name}
                  className="w-full h-64 object-cover"
                />
                <CardContent className="p-6 text-center">
                  <h3 className="mb-1">{leader.name}</h3>
                  <p className="text-gray-600">{leader.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6">Join Us on This Journey</h2>
          <p className="mb-8 text-blue-100">
            Whether you're looking to transform your business or advance your career, we'd love to hear from you
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => onNavigate('client-onboarding')}
              className="bg-white text-blue-600 hover:bg-blue-50"
              size="lg"
            >
              Become a Client
            </Button>
            <Button
              onClick={() => onNavigate('careers')}
              variant="outline"
              className="border-white bg-transparent text-white hover:bg-white/10"
              size="lg"
            >
              Explore Careers
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
