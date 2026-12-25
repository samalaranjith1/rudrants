import { Linkedin, Twitter, Facebook, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNavigation = (page: string) => {
    onNavigate(page);
    window.scrollTo(0, 0);
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="mb-4 rounded-lg bg-white p-1.5 inline-block">
              <BrandLogo compact />
            </div>
            <p className="mb-4">
              Leading the digital transformation journey with innovative solutions and expert consulting.
            </p>
            <div className="flex space-x-4">
              <button className="hover:text-blue-400 transition-colors">
                <Linkedin className="h-5 w-5" />
              </button>
              <button className="hover:text-blue-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </button>
              <button className="hover:text-blue-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </button>
              <button className="hover:text-blue-400 transition-colors">
                <Youtube className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNavigation('custom-software')}
                  className="hover:text-blue-400 transition-colors"
                >
                  Custom Software Development
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('ai-automation')}
                  className="hover:text-blue-400 transition-colors"
                >
                  AI & Agentic AI Solutions
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('website-development')}
                  className="hover:text-blue-400 transition-colors"
                >
                  Web Application Development
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('cloud-services')}
                  className="hover:text-blue-400 transition-colors"
                >
                  Cloud & DevOps Engineering
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('qa-testing')}
                  className="hover:text-blue-400 transition-colors"
                >
                  Software Testing & Quality Engineering
                </button>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNavigation('about')}
                  className="hover:text-blue-400 transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('careers')}
                  className="hover:text-blue-400 transition-colors"
                >
                  Careers
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('contact')}
                  className="hover:text-blue-400 transition-colors"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('client-onboarding')}
                  className="hover:text-blue-400 transition-colors"
                >
                  Client Onboarding
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                <span>123 Business Avenue, Tech Park, CA 94025</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-2 flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-2 flex-shrink-0" />
                <span>info@rudrants.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p>&copy; 2025 Rudrants - Software Tech Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
