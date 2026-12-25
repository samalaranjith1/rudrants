import { CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ServicePageProps {
  onNavigate: (page: string) => void;
  title: string;
  description: string;
  heroImage: string;
  offerings: Array<{
    title: string;
    description: string;
  }>;
  benefits: string[];
  ctaTitle: string;
  ctaDescription: string;
}

export function ServicePage({
  onNavigate,
  title,
  description,
  heroImage,
  offerings,
  benefits,
  ctaTitle,
  ctaDescription,
}: ServicePageProps) {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="mb-6">{title}</h1>
              <p className="text-blue-100 mb-8">{description}</p>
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
                src={heroImage}
                alt={title}
                className="rounded-lg shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Offerings */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">What We Offer</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive solutions tailored to your business needs
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offerings.map((offering, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <h3 className="mb-3">{offering.title}</h3>
                  <p className="text-gray-600">{offering.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="mb-8 text-center">Key Benefits</h2>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start bg-white p-4 rounded-lg">
                  <CheckCircle className="h-6 w-6 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6">{ctaTitle}</h2>
          <p className="mb-8 text-blue-100">{ctaDescription}</p>
          <Button
            onClick={() => onNavigate('client-onboarding')}
            className="bg-white text-blue-600 hover:bg-blue-50"
            size="lg"
          >
            Get Started Today <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}
