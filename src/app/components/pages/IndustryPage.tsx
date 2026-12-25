import { CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface IndustryPageProps {
  onNavigate: (page: string) => void;
  title: string;
  description: string;
  heroImage: string;
  challenges: string[];
  solutions: Array<{
    title: string;
    description: string;
  }>;
  caseStudy?: {
    client: string;
    challenge: string;
    solution: string;
    results: string[];
  };
  ctaTitle: string;
  ctaDescription: string;
}

export function IndustryPage({
  onNavigate,
  title,
  description,
  heroImage,
  challenges,
  solutions,
  caseStudy,
  ctaTitle,
  ctaDescription,
}: IndustryPageProps) {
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

      {/* Challenges */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="mb-8 text-center">Industry Challenges We Address</h2>
            <div className="space-y-4">
              {challenges.map((challenge, index) => (
                <div key={index} className="flex items-start bg-gray-50 p-4 rounded-lg">
                  <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mr-4">
                    {index + 1}
                  </div>
                  <p className="text-gray-700 pt-1">{challenge}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Our Solutions</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Tailored technology solutions for {title.toLowerCase()}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((solution, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <h3 className="mb-3">{solution.title}</h3>
                  <p className="text-gray-600">{solution.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study */}
      {caseStudy && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="mb-4">Success Story</h2>
                <p className="text-gray-600">See how we helped transform a leading organization</p>
              </div>
              <Card>
                <CardContent className="p-8">
                  <h3 className="mb-6">{caseStudy.client}</h3>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="mb-2 text-blue-600">Challenge</h4>
                      <p className="text-gray-600">{caseStudy.challenge}</p>
                    </div>
                    
                    <div>
                      <h4 className="mb-2 text-blue-600">Solution</h4>
                      <p className="text-gray-600">{caseStudy.solution}</p>
                    </div>
                    
                    <div>
                      <h4 className="mb-3 text-blue-600">Results</h4>
                      <div className="space-y-2">
                        {caseStudy.results.map((result, index) => (
                          <div key={index} className="flex items-start">
                            <CheckCircle className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                            <p className="text-gray-700">{result}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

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
            Start Your Transformation <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}
