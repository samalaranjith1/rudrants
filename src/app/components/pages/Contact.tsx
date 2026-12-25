import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Card, CardContent } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { toast } from 'sonner@2.0.3';
import { SampleContentNotice } from '../SampleContentNotice';
import { submitContactMessage } from '../../services/modules/inquiryService';

interface ContactProps {
  onNavigate: (page: string) => void;
}

export function Contact({ onNavigate }: ContactProps) {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setSubmitted(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitted || isSubmitting) return;
    
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await submitContactMessage(formData);
      if (!response.success) {
        toast.error(response.message);
        return;
      }
      setSubmitted(true);
      toast.success('Message saved in this browser.');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to save your message.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const offices = [
    {
      city: 'San Francisco',
      address: '123 Tech Boulevard, CA 94025',
      phone: '+1 (555) 123-4567',
      email: 'sf@rudrants.com',
    },
    {
      city: 'New York',
      address: '456 Innovation Ave, NY 10001',
      phone: '+1 (555) 234-5678',
      email: 'ny@rudrants.com',
    },
    {
      city: 'London',
      address: '789 Digital Street, EC1A 1BB',
      phone: '+44 20 1234 5678',
      email: 'london@rudrants.com',
    },
    {
      city: 'Singapore',
      address: '101 Tech Park Road, 238801',
      phone: '+65 1234 5678',
      email: 'sg@rudrants.com',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-6">Contact Us</h1>
          <p className="text-blue-100 max-w-2xl mx-auto">
            Get in touch with our team. We're here to help you transform your business.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="mb-6">Send Us a Message</h2>
              <div className="mb-6">
                <SampleContentNotice>
                  Messages are saved in this browser for the demo and are not emailed or sent to Rudrants.
                </SampleContentNotice>
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Enter your full name"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="name@company.com"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="+1 (555) 123-4567"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="company">Company</Label>
                  <Input
                    id="company"
                    value={formData.company}
                    onChange={(e) => handleInputChange('company', e.target.value)}
                    placeholder="Your company name"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Select value={formData.subject} onValueChange={(value) => handleInputChange('subject', value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General Inquiry</SelectItem>
                      <SelectItem value="services">Services & Solutions</SelectItem>
                      <SelectItem value="partnership">Partnership Opportunities</SelectItem>
                      <SelectItem value="careers">Careers</SelectItem>
                      <SelectItem value="support">Technical Support</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    placeholder="Tell us how we can help you"
                    className="mt-1 min-h-[150px]"
                  />
                </div>

                <Button type="submit" disabled={submitted || isSubmitting} className="bg-blue-600 hover:bg-blue-700 w-full" size="lg">
                  {submitted ? 'Message Saved' : isSubmitting ? 'Saving Message…' : 'Save Message'} <Send className="ml-2 h-5 w-5" />
                </Button>
                {submitted && <p className="text-sm text-green-700" role="status">Your message is saved in this browser&apos;s demo inbox.</p>}
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <h2 className="mb-6">Get in Touch</h2>
              
              <Card>
                <CardContent className="p-6 space-y-6">
                  <div className="flex items-start">
                    <MapPin className="h-6 w-6 text-blue-600 mr-4 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="mb-1">Headquarters</h4>
                      <p className="text-gray-600">
                        123 Business Avenue<br />
                        Tech Park, CA 94025<br />
                        United States
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Phone className="h-6 w-6 text-blue-600 mr-4 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="mb-1">Phone</h4>
                      <p className="text-gray-600">+1 (555) 123-4567</p>
                      <p className="text-gray-600 text-sm">Mon-Fri 9am-6pm PST</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Mail className="h-6 w-6 text-blue-600 mr-4 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="mb-1">Email</h4>
                      <p className="text-gray-600">info@rudrants.com</p>
                      <p className="text-gray-600">support@rudrants.com</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Clock className="h-6 w-6 text-blue-600 mr-4 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="mb-1">Business Hours</h4>
                      <p className="text-gray-600">
                        Monday - Friday: 9:00 AM - 6:00 PM<br />
                        Saturday: 10:00 AM - 2:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-6">
                  <h3 className="mb-3">Looking to Join Our Team?</h3>
                  <p className="text-gray-600 mb-4">
                    Explore exciting career opportunities and be part of our innovative team.
                  </p>
                  <Button
                    onClick={() => onNavigate('careers')}
                    variant="outline"
                    className="w-full"
                  >
                    View Career Opportunities
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Global Offices */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Our Global Offices</h2>
            <p className="text-gray-600">Find us in major cities around the world</p>
          </div>
          <div className="mb-8">
            <SampleContentNotice>
              Office locations and contact details are sample content and must be verified before publication.
            </SampleContentNotice>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {offices.map((office, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <h3 className="mb-4">{office.city}</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start">
                      <MapPin className="h-4 w-4 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                      <p className="text-gray-600">{office.address}</p>
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 text-blue-600 mr-2 flex-shrink-0" />
                      <p className="text-gray-600">{office.phone}</p>
                    </div>
                    <div className="flex items-center">
                      <Mail className="h-4 w-4 text-blue-600 mr-2 flex-shrink-0" />
                      <p className="text-gray-600">{office.email}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
