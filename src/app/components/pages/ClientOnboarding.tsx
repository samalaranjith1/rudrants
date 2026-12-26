import { useState } from 'react';
import { CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Checkbox } from '../ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { toast } from 'sonner@2.0.3';
import { SampleContentNotice } from '../SampleContentNotice';
import { apiConfig } from '../../services/api/apiConfig';
import { submitClientInquiry } from '../../services/modules/inquiryService';

interface ClientOnboardingProps {
  onNavigate: (page: string) => void;
}

export function ClientOnboarding({ onNavigate }: ClientOnboardingProps) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    // Step 1: Company Information
    companyName: '',
    industry: '',
    companySize: '',
    website: '',
    
    // Step 2: Contact Information
    contactName: '',
    email: '',
    phone: '',
    jobTitle: '',
    
    // Step 3: Project Details
    servicesInterested: [] as string[],
    projectDescription: '',
    timeline: '',
    budget: '',
    
    // Step 4: Additional Information
    currentChallenges: '',
    expectations: '',
    additionalNotes: '',
  });

  const totalSteps = 4;
  const stepTitles = [
    'Company information',
    'Contact information',
    'Project details',
    'Additional information',
  ];
  const stepDescriptions = [
    'Tell us a little about your organization.',
    'Share who we should contact about your request.',
    'Choose the services you need and outline the project.',
    'Add any context that will help us prepare for a conversation.',
  ];

  const serviceGroups = [
    {
      name: 'Core services for your website',
      services: [
        'Custom Software Development',
        'AI & Agentic AI Solutions',
        'Web Application Development',
        'Digital Transformation & Modernization',
        'Cloud & DevOps Engineering',
        'Software Testing & Quality Engineering',
        'IT Staffing & Dedicated Development Teams',
        'Application Maintenance & Support',
      ],
    },
    {
      name: 'Additional specialized services',
      services: [
        'Data Engineering',
        'Business Intelligence',
        'UI/UX Design',
        'Mobile Development',
        'Cybersecurity',
        'API Integration',
        'E-commerce Development',
        'Technical Consulting',
      ],
    },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setSubmitted(false);
  };

  const handleServiceToggle = (service: string) => {
    setFormData((prev) => ({
      ...prev,
      servicesInterested: prev.servicesInterested.includes(service)
        ? prev.servicesInterested.filter((s) => s !== service)
        : [...prev.servicesInterested, service],
    }));
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep((prev) => Math.min(prev + 1, totalSteps));
    }
  };

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const validateStep = () => {
    if (step === 1) {
      if (!formData.companyName.trim() || !formData.industry || !formData.companySize) {
        toast.error('Please fill in all required fields');
        return false;
      }
    } else if (step === 2) {
      if (!formData.contactName.trim() || !formData.email.trim() || !formData.phone.trim()) {
        toast.error('Please fill in all required fields');
        return false;
      }
      if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
        toast.error('Please enter a valid email address');
        return false;
      }
    } else if (step === 3) {
      if (
        formData.servicesInterested.length === 0 ||
        !formData.projectDescription.trim() ||
        !formData.timeline
      ) {
        toast.error('Please fill in all required fields');
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async () => {
    if (submitted || isSubmitting) return;
    if (!validateStep()) return;
    setIsSubmitting(true);
    try {
      const result = await submitClientInquiry(formData);
      if (!result.success) {
        toast.error(result.message);
        return;
      }
      setSubmitted(true);
      toast.success('Your project inquiry is saved in this browser.');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to save the project inquiry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <Label htmlFor="companyName">Company Name *</Label>
              <Input
                id="companyName"
                value={formData.companyName}
                onChange={(e) => handleInputChange('companyName', e.target.value)}
                placeholder="Enter your company name"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="industry">Industry *</Label>
              <Select value={formData.industry} onValueChange={(value) => handleInputChange('industry', value)}>
                <SelectTrigger id="industry" className="mt-1">
                  <SelectValue placeholder="Select your industry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="healthcare">Healthcare</SelectItem>
                  <SelectItem value="financial">Financial Services</SelectItem>
                  <SelectItem value="retail">Retail & E-commerce</SelectItem>
                  <SelectItem value="manufacturing">Manufacturing</SelectItem>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="education">Education</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="companySize">Company Size *</Label>
              <Select value={formData.companySize} onValueChange={(value) => handleInputChange('companySize', value)}>
                <SelectTrigger id="companySize" className="mt-1">
                  <SelectValue placeholder="Select company size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-50">1-50 employees</SelectItem>
                  <SelectItem value="51-200">51-200 employees</SelectItem>
                  <SelectItem value="201-1000">201-1,000 employees</SelectItem>
                  <SelectItem value="1001-5000">1,001-5,000 employees</SelectItem>
                  <SelectItem value="5000+">5,000+ employees</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="website">Company Website</Label>
              <Input
                id="website"
                value={formData.website}
                onChange={(e) => handleInputChange('website', e.target.value)}
                placeholder="https://www.example.com"
                className="mt-1"
              />
            </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <Label htmlFor="contactName">Full Name *</Label>
              <Input
                id="contactName"
                value={formData.contactName}
                onChange={(e) => handleInputChange('contactName', e.target.value)}
                placeholder="Enter your full name"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="email">Business Email *</Label>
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
              <Label htmlFor="phone">Phone Number *</Label>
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
              <Label htmlFor="jobTitle">Job Title</Label>
              <Input
                id="jobTitle"
                value={formData.jobTitle}
                onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                placeholder="e.g., CTO, IT Director"
                className="mt-1"
              />
            </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-900">Services Interested In *</p>
                <span className="text-sm text-gray-500" aria-live="polite">
                  {formData.servicesInterested.length} selected
                </span>
              </div>
              <div className="space-y-4">
                {serviceGroups.map((group) => (
                  <fieldset key={group.name} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                    <legend className="px-1 text-sm font-semibold text-slate-800">{group.name}</legend>
                    <div className="grid md:grid-cols-2 gap-4">
                      {group.services.map((service) => {
                        const selected = formData.servicesInterested.includes(service);
                        const serviceId = service.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                        return (
                          <div
                            key={service}
                            className={`flex items-start gap-3 rounded-lg border p-3 transition-colors ${
                              selected
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-slate-200 bg-white hover:border-blue-300'
                            }`}
                          >
                            <Checkbox
                              id={serviceId}
                              checked={selected}
                              onCheckedChange={() => handleServiceToggle(service)}
                              className="mt-0.5"
                            />
                            <label htmlFor={serviceId} className="cursor-pointer text-sm leading-5 text-slate-700">
                              {service}
                            </label>
                          </div>
                        );
                      })}
                    </div>
                  </fieldset>
                ))}
              </div>
              <p className="mt-2 text-sm text-gray-500">Choose one or more services that best fit your needs.</p>
            </div>

            <div>
              <Label htmlFor="projectDescription">Project Description *</Label>
              <Textarea
                id="projectDescription"
                value={formData.projectDescription}
                onChange={(e) => handleInputChange('projectDescription', e.target.value)}
                placeholder="Describe your project requirements and objectives"
                className="mt-1 min-h-[120px]"
              />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <Label htmlFor="timeline">Expected Timeline *</Label>
              <Select value={formData.timeline} onValueChange={(value) => handleInputChange('timeline', value)}>
                <SelectTrigger id="timeline" className="mt-1">
                  <SelectValue placeholder="Select timeline" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="immediate">Immediate (Within 1 month)</SelectItem>
                  <SelectItem value="1-3months">1-3 months</SelectItem>
                  <SelectItem value="3-6months">3-6 months</SelectItem>
                  <SelectItem value="6-12months">6-12 months</SelectItem>
                  <SelectItem value="12months+">12+ months</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="budget">Estimated Budget Range</Label>
              <Select value={formData.budget} onValueChange={(value) => handleInputChange('budget', value)}>
                <SelectTrigger id="budget" className="mt-1">
                  <SelectValue placeholder="Select budget range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="<50k">Less than $50,000</SelectItem>
                  <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                  <SelectItem value="100k-250k">$100,000 - $250,000</SelectItem>
                  <SelectItem value="250k-500k">$250,000 - $500,000</SelectItem>
                  <SelectItem value="500k+">$500,000+</SelectItem>
                </SelectContent>
              </Select>
            </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="currentChallenges">Current Challenges</Label>
              <Textarea
                id="currentChallenges"
                value={formData.currentChallenges}
                onChange={(e) => handleInputChange('currentChallenges', e.target.value)}
                placeholder="What are the main challenges you're facing?"
                className="mt-1 min-h-[120px]"
              />
            </div>

            <div>
              <Label htmlFor="expectations">Expectations from Rudrants</Label>
              <Textarea
                id="expectations"
                value={formData.expectations}
                onChange={(e) => handleInputChange('expectations', e.target.value)}
                placeholder="What do you expect from our partnership?"
                className="mt-1 min-h-[120px]"
              />
            </div>

            <div>
              <Label htmlFor="additionalNotes">Additional Notes</Label>
              <Textarea
                id="additionalNotes"
                value={formData.additionalNotes}
                onChange={(e) => handleInputChange('additionalNotes', e.target.value)}
                placeholder="Any other information you'd like to share"
                className="mt-1 min-h-[120px]"
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 text-left sm:mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-700">
            Rudrants | Project inquiry
          </p>
          <h1 className="mb-3 text-slate-900">Let&apos;s talk about your project</h1>
          <p className="max-w-2xl text-gray-600">
            Share a few details so our team can understand your goals and prepare a useful first conversation.
          </p>
        </div>

        <div className="mb-6">
          <SampleContentNotice>
            {apiConfig.mode === 'http'
              ? 'Submitting sends your project enquiry to the Rudrants backend.'
              : 'Submitting saves this demo inquiry in this browser. It is not sent to Rudrants.'}
          </SampleContentNotice>
        </div>

        {/* Progress Indicator */}
        <Card className="mb-6 border-slate-200 shadow-sm">
          <CardContent className="p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-900">
                  Step {step} of {totalSteps}: {stepTitles[step - 1]}
                </p>
                <p className="mt-1 text-sm text-slate-500">{stepDescriptions[step - 1]}</p>
              </div>
              <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                {Math.round((step / totalSteps) * 100)}%
              </span>
            </div>
            <div className="mb-4 h-2 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-valuemin={0} aria-valuemax={totalSteps} aria-valuenow={step} aria-label="Onboarding progress">
              <div
                className="h-full rounded-full bg-blue-600 transition-all duration-300"
                style={{ width: `${(step / totalSteps) * 100}%` }}
              />
            </div>
            <div className="grid grid-cols-4 gap-2 text-center">
              {stepTitles.map((title, index) => {
                const stepNumber = index + 1;
                const isComplete = stepNumber < step;
                const isCurrent = stepNumber === step;
                return (
                  <div
                    key={title}
                    className={`text-xs font-medium ${
                      isCurrent ? 'text-blue-700' : isComplete ? 'text-slate-700' : 'text-slate-400'
                    }`}
                    aria-current={isCurrent ? 'step' : undefined}
                  >
                    <span className="hidden sm:inline">{title}</span>
                    <span className="sm:hidden">Step {stepNumber}</span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Form Card */}
        <Card className="overflow-hidden border-slate-200 shadow-xl shadow-slate-900/5">
          <CardHeader className="border-b border-slate-100 bg-white px-6 py-5 sm:px-8">
            <CardTitle className="text-xl text-slate-900">{stepTitles[step - 1]}</CardTitle>
            <p className="text-sm text-slate-500">{stepDescriptions[step - 1]}</p>
          </CardHeader>
          <CardContent className="p-6 sm:p-8">
            {renderStepContent()}

            {/* Navigation Buttons */}
            <div className="mt-8 flex justify-between border-t border-slate-100 pt-6">
              <Button
                type="button"
                variant="outline"
                onClick={handleBack}
                disabled={step === 1}
              >
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>

              {step < totalSteps ? (
                <Button type="button" onClick={handleNext} className="bg-blue-600 hover:bg-blue-700">
                  Continue <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button type="button" onClick={handleSubmit} disabled={submitted || isSubmitting} className="bg-green-600 hover:bg-green-700">
                  {submitted ? 'Inquiry saved' : isSubmitting ? 'Saving inquiry…' : 'Submit inquiry'} <CheckCircle className="ml-2 h-4 w-4" />
                </Button>
              )}
            </div>
            {submitted && (
              <p className="mt-4 rounded-lg bg-green-50 p-4 text-sm text-green-800" role="status">
                Your inquiry is saved in this browser&apos;s demo data. You can return to the homepage or keep this page open to review your submission.
              </p>
            )}
          </CardContent>
        </Card>

        {/* Help Section */}
        <Card className="mt-6 border-blue-100 bg-blue-50/70 shadow-sm">
          <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <h3 className="mb-1 text-slate-900">Prefer to talk first?</h3>
              <p className="text-sm text-slate-600">
                Contact our team and we&apos;ll help you choose the right next step.
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => onNavigate('contact')}
              className="shrink-0 border-blue-200 bg-white hover:bg-blue-50"
            >
              Contact Rudrants
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
