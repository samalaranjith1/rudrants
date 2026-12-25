import { useEffect, useState, type ReactNode } from 'react';
import {
  ArrowLeft, ArrowUpRight, BadgeCheck, BookOpen, Building2, Calendar, CheckCircle2,
  Download, FileCheck2, FileText, Headphones, MessageSquare, Plus, Search,
  Send, Users, WandSparkles,
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { BrandLogo } from '../../BrandLogo';
import { Badge } from '../../ui/badge';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../ui/dialog';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { Textarea } from '../../ui/textarea';
import { Progress } from '../../ui/progress';
import { DocumentUploadButton } from '../DocumentUploadButton';
import { downloadDemoCsv } from '../portalDemo';
import { usePortalCollection } from '../../../hooks/usePortalCollection';
import { listPortalDocuments, type PortalDocument } from '../../../services/modules/documentService';
import {
  clientChangeRequestSeed,
  clientCompanyProfileSeed,
  clientContactSeed,
  clientContractSeed,
  clientInvoiceSeed,
  clientMeetingRequestSeed,
  clientProjectMessageSeed,
  clientProjectRequestSeed,
  clientProjectSeed,
  clientProposalSeed,
  clientSupportTicketSeed,
  type ClientChangeRequest,
  type ClientCompanyProfile,
  type ClientContact,
  type ClientContract,
  type ClientMeetingRequest,
  type ClientProject,
  type ClientProjectMessage,
  type ClientProjectRequest,
  type ClientProposal,
  type ClientSupportTicket,
} from '../../../services/mocks/clientSeedData';
import { getPortalRecord, savePortalRecord } from '../../../services/modules/portalDataService';

interface ClientModuleProps {
  onNavigate: (page: string) => void;
}

function ClientModuleShell({
  onNavigate,
  title,
  description,
  children,
}: ClientModuleProps & { title: string; description: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <BrandLogo compact showName />
            <span className="hidden h-8 w-px bg-slate-200 sm:block" />
            <span className="hidden min-w-0 truncate text-sm font-semibold text-slate-700 sm:block">{title}</span>
          </div>
          <Button variant="outline" size="sm" aria-label="Back to client dashboard" onClick={() => onNavigate('client-portal-dashboard')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Dashboard</span>
            <span className="sm:hidden">Back</span>
          </Button>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="relative mb-7 overflow-hidden rounded-2xl bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-800 p-6 text-white shadow-lg sm:p-8">
          <div className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full border-[28px] border-white/[0.07]" />
          <div className="relative max-w-3xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">Rudrants client workspace</p>
            <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{title}</h1>
            <p className="mt-2 text-sm leading-6 text-blue-100 sm:text-base">{description}</p>
          </div>
        </section>
        <div className="space-y-6">{children}</div>
      </main>
    </div>
  );
}

const serviceCatalog = [
  { title: 'Custom Software Development', category: 'Product engineering', summary: 'Purpose-built business applications, SaaS products, CRM, ERP, and workflow automation.' },
  { title: 'AI & Agentic AI Solutions', category: 'Artificial intelligence', summary: 'Practical AI assistants, RAG search, tool integrations, and workflow automation.' },
  { title: 'Web & Mobile Applications', category: 'Application development', summary: 'Responsive web products, customer portals, mobile apps, and API services.' },
  { title: 'Cloud & DevOps Engineering', category: 'Cloud platforms', summary: 'Cloud migration, container platforms, delivery pipelines, and observability.' },
  { title: 'Digital Transformation', category: 'Modernization', summary: 'Legacy modernization, API upgrades, and application performance improvements.' },
  { title: 'Software Testing & Quality', category: 'Quality engineering', summary: 'Automation, API and end-to-end testing, accessibility, and performance validation.' },
  { title: 'IT Staffing & Dedicated Teams', category: 'Team augmentation', summary: 'Dedicated engineers, product specialists, and QA resources for delivery teams.' },
  { title: 'Application Maintenance & Support', category: 'Managed support', summary: 'Planned maintenance, production support, dependency updates, and enhancements.' },
];

export function ClientServiceCatalog({ onNavigate }: ClientModuleProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [service, setService] = useState(serviceCatalog[0].title);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [technologyPreferences, setTechnologyPreferences] = useState('');
  const [requirementAnalysis, setRequirementAnalysis] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [targetTimeline, setTargetTimeline] = useState('');
  const [requirementDocument, setRequirementDocument] = useState('');
  const { records: requests, updateRecords, isLoading } = usePortalCollection<ClientProjectRequest>('client', 'project-requests', clientProjectRequestSeed);

  const submitRequest = async () => {
    if (!name.trim() || !description.trim() || !budgetRange || !targetTimeline) {
      toast.error('Complete the project name, need, budget range, and target timeline.');
      return;
    }
    try {
      const saved = await updateRecords((current) => [{
        id: crypto.randomUUID(),
        name: name.trim(),
        description: description.trim(),
        service,
        budgetRange,
        targetTimeline,
        technologyPreferences: technologyPreferences.trim() || undefined,
        requirementDocumentId: requirementDocument || undefined,
        status: 'Requested',
        createdAt: new Date().toISOString(),
      }, ...current]);
      if (!saved) return;
      toast.success('Consultation request saved in this browser demo.');
      setName('');
      setDescription('');
      setTechnologyPreferences('');
      setRequirementAnalysis('');
      setBudgetRange('');
      setTargetTimeline('');
      setRequirementDocument('');
      setDialogOpen(false);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to save the consultation request.');
    }
  };

  const analyzeRequirements = () => {
    const text = `${service} ${description} ${technologyPreferences}`.toLowerCase();
    const recommendations: string[] = [];
    if (/cloud|aws|azure|migration|infrastructure/.test(text)) recommendations.push('Cloud migration and DevOps discovery');
    if (/ai|assistant|chatbot|llm|automation/.test(text)) recommendations.push('AI solution discovery and data-readiness review');
    if (/mobile|ios|android|app/.test(text)) recommendations.push('Mobile application architecture and UX review');
    if (/legacy|modern|monolith|performance/.test(text)) recommendations.push('Application modernization assessment');
    if (/test|quality|qa|accessibility/.test(text)) recommendations.push('Quality engineering and accessibility assessment');
    if (recommendations.length === 0) recommendations.push('Product discovery workshop to clarify scope and success measures');
    setRequirementAnalysis(recommendations.join(' · '));
  };

  return (
    <ClientModuleShell onNavigate={onNavigate} title="Services catalog" description="Explore Rudrants service areas and submit a structured consultation request. Requests are saved in this browser demo; they are not sent to a sales team.">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {serviceCatalog.map((item, index) => (
          <Card key={item.title} className="overflow-hidden border-slate-200 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className={`h-1.5 ${['bg-blue-600', 'bg-violet-600', 'bg-cyan-600', 'bg-emerald-600'][index % 4]}`} />
            <CardHeader className="pb-3">
              <Badge variant="secondary" className="w-fit">{item.category}</Badge>
              <CardTitle className="pt-2 text-base">{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="min-h-16 text-sm leading-6 text-slate-600">{item.summary}</p>
              <Button className="mt-4 w-full" variant="outline" onClick={() => { setService(item.title); setDialogOpen(true); }}>
                Request consultation <ArrowUpRight className="ml-1 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader><CardTitle>Recent consultation requests</CardTitle></CardHeader>
        <CardContent>
          {requests.length === 0 ? <p className="text-sm text-slate-500">Your submitted requests will be listed here.</p> : (
            <div className="space-y-3">
              {requests.map((request) => (
                <div key={request.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4">
                  <div>
                    <p className="font-medium text-slate-800">{request.name}</p>
                    <p className="mt-1 text-sm text-slate-500">{request.service ?? 'Project consultation'} · {request.budgetRange ?? 'Budget not specified'} · {new Date(request.createdAt).toLocaleDateString()}</p>
                  </div>
                  <Badge variant="secondary">{request.status}</Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Request a consultation</DialogTitle>
            <DialogDescription>Share a few details to create a local demo request for {service}.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2"><Label htmlFor="client-service-name">Request name</Label><Input id="client-service-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Customer analytics modernization" /></div>
            <div className="space-y-2"><Label htmlFor="client-service-description">Business need</Label><Textarea id="client-service-description" rows={4} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Describe the outcome you want to achieve." /></div>
            <div className="space-y-2">
              <Label htmlFor="client-service-technology">Technology preferences (optional)</Label>
              <Textarea id="client-service-technology" rows={2} value={technologyPreferences} onChange={(event) => { setTechnologyPreferences(event.target.value); setRequirementAnalysis(''); }} placeholder="Current platform, preferred cloud, languages, or integrations" />
              <Button variant="outline" size="sm" onClick={analyzeRequirements}><WandSparkles className="mr-2 h-4 w-4" />Analyze requirements (demo)</Button>
              {requirementAnalysis && <p aria-live="polite" className="rounded-lg bg-violet-50 p-3 text-sm text-violet-900"><strong>Suggested discovery:</strong> {requirementAnalysis}<br /><span className="text-xs">Keyword-based sample guidance; not AI output or a technical estimate.</span></p>}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="client-service-budget">Estimated budget</Label>
                <Select value={budgetRange} onValueChange={setBudgetRange}>
                  <SelectTrigger id="client-service-budget"><SelectValue placeholder="Choose a range" /></SelectTrigger>
                  <SelectContent><SelectItem value="Under $25,000">Under $25,000</SelectItem><SelectItem value="$25,000-$75,000">$25,000-$75,000</SelectItem><SelectItem value="$75,000-$150,000">$75,000-$150,000</SelectItem><SelectItem value="$150,000+">$150,000+</SelectItem><SelectItem value="To be discussed">To be discussed</SelectItem></SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="client-service-timeline">Target timeline</Label>
                <Select value={targetTimeline} onValueChange={setTargetTimeline}>
                  <SelectTrigger id="client-service-timeline"><SelectValue placeholder="Choose a timeline" /></SelectTrigger>
                  <SelectContent><SelectItem value="Under 3 months">Under 3 months</SelectItem><SelectItem value="3-6 months">3-6 months</SelectItem><SelectItem value="6-12 months">6-12 months</SelectItem><SelectItem value="Flexible">Flexible</SelectItem></SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Requirements document (optional)</Label>
              <DocumentUploadButton portal="client" category="Requirements" onUploaded={(document) => setRequirementDocument(document.id)}>
                <FileText className="mr-2 h-4 w-4" />{requirementDocument ? 'Replace attached document' : 'Upload requirements'}
              </DocumentUploadButton>
              {requirementDocument && <p className="text-xs text-emerald-700">A requirements file is attached to this browser demo request.</p>}
            </div>
            <Button className="w-full" onClick={() => void submitRequest()} disabled={isLoading}>Save consultation request</Button>
          </div>
        </DialogContent>
      </Dialog>
    </ClientModuleShell>
  );
}

export function ClientProfileSettings({ onNavigate }: ClientModuleProps) {
  const [profile, setProfile] = useState<ClientCompanyProfile>(clientCompanyProfileSeed);
  const [profileLoading, setProfileLoading] = useState(true);
  const [contacts, setContacts] = useState({ name: '', email: '', role: '', access: 'Project Viewer' as ClientContact['access'] });
  const [companyDocuments, setCompanyDocuments] = useState<PortalDocument[]>([]);
  const { records: clientContacts, updateRecords, isLoading: contactsLoading } = usePortalCollection<ClientContact>('client', 'contacts', clientContactSeed);
  const onboardingChecks = [
    { label: 'Company information', complete: Boolean(profile.companyName.trim() && profile.industry.trim()) },
    { label: 'Primary contact', complete: Boolean(profile.primaryContact.trim() && profile.primaryEmail.trim()) },
    { label: 'Billing and tax details', complete: Boolean(profile.billingAddress.trim() && profile.taxId.trim()) },
    { label: 'Additional portal contacts', complete: clientContacts.length > 1 },
    { label: 'Verification document', complete: companyDocuments.some((document) => document.category === 'Company Verification') },
  ];
  const onboardingProgress = Math.round((onboardingChecks.filter((check) => check.complete).length / onboardingChecks.length) * 100);

  useEffect(() => {
    let active = true;
    getPortalRecord<ClientCompanyProfile>('client', 'company-profile')
      .then((response) => {
        if (!active) return;
        if (!response.success) toast.error(response.message);
        else if (response.data) setProfile(response.data);
      })
      .catch((error) => toast.error(error instanceof Error ? error.message : 'Unable to load the company profile.'))
      .finally(() => { if (active) setProfileLoading(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;
    listPortalDocuments('client')
      .then((response) => {
        if (!active) return;
        if (!response.success) toast.error(response.message);
        else setCompanyDocuments(response.data);
      })
      .catch((error) => { if (active) toast.error(error instanceof Error ? error.message : 'Unable to load account documents.'); });
    return () => { active = false; };
  }, []);

  const setField = <K extends keyof ClientCompanyProfile>(field: K, value: ClientCompanyProfile[K]) => {
    setProfile((current) => ({ ...current, [field]: value }));
  };

  const saveProfile = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!profile.companyName.trim() || !profile.primaryContact.trim() || !/^\S+@\S+\.\S+$/.test(profile.primaryEmail.trim())) {
      toast.error('Enter a company name, primary contact, and valid business email.');
      return;
    }
    try {
      const response = await savePortalRecord('client', 'company-profile', {
        ...profile,
        companyName: profile.companyName.trim(),
        primaryContact: profile.primaryContact.trim(),
        primaryEmail: profile.primaryEmail.trim(),
      });
      if (!response.success) toast.error(response.message);
      else toast.success('Company profile saved in this browser demo.');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to save the company profile.');
    }
  };

  const addContact = async () => {
    if (!contacts.name.trim() || !/^\S+@\S+\.\S+$/.test(contacts.email.trim()) || !contacts.role.trim()) {
      toast.error('Enter a contact name, valid email, and role.');
      return;
    }
    try {
      const saved = await updateRecords((current) => [...current, {
        ...contacts,
        id: crypto.randomUUID(),
        name: contacts.name.trim(),
        email: contacts.email.trim(),
        role: contacts.role.trim(),
        status: 'Demo-only',
      }]);
      if (saved) {
        setContacts({ name: '', email: '', role: '', access: 'Project Viewer' });
        toast.success('Demo contact added. No invitation email was sent.');
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to add this contact.');
    }
  };

  const removeContact = async (contact: ClientContact) => {
    if (contact.access === 'Administrator') {
      toast.error('The primary administrator cannot be removed from this demo account.');
      return;
    }
    try {
      await updateRecords((current) => current.filter((item) => item.id !== contact.id));
      toast.success('Contact removed from this browser demo.');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to remove this contact.');
    }
  };

  return (
    <ClientModuleShell onNavigate={onNavigate} title="Company profile & access" description="Maintain account and billing details, manage demo portal contacts, and store verification files locally. Changes stay in this browser.">
      <Card className="border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50">
        <CardContent className="grid gap-5 p-5 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <div className="flex items-center justify-between gap-3"><p className="font-semibold text-slate-900">Client onboarding checklist</p><Badge variant="secondary">{onboardingProgress}% complete</Badge></div>
            <Progress value={onboardingProgress} className="mt-3 h-2" />
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {onboardingChecks.map((check) => <p key={check.label} className={`flex items-center gap-2 text-sm ${check.complete ? 'text-emerald-800' : 'text-slate-600'}`}><CheckCircle2 className={`h-4 w-4 ${check.complete ? 'text-emerald-600' : 'text-slate-300'}`} />{check.label}</p>)}
            </div>
          </div>
          <div className="rounded-xl border border-blue-100 bg-white/80 p-4 md:min-w-56">
            <p className="text-xs uppercase tracking-wide text-slate-500">Assigned account manager</p>
            <p className="mt-1 font-semibold text-slate-900">Sarah Johnson</p>
            <p className="text-sm text-slate-600">Client Success Manager</p>
            <p className="mt-2 text-xs text-slate-500">Illustrative demo assignment</p>
          </div>
        </CardContent>
      </Card>
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Building2 className="h-5 w-5 text-blue-700" />Company information</CardTitle></CardHeader>
          <CardContent>
            {profileLoading ? <p className="text-sm text-slate-500">Loading saved profile…</p> : (
              <form className="grid gap-4 sm:grid-cols-2" onSubmit={(event) => void saveProfile(event)}>
                <div className="space-y-2"><Label htmlFor="client-company-name">Company name</Label><Input id="client-company-name" value={profile.companyName} onChange={(event) => setField('companyName', event.target.value)} /></div>
                <div className="space-y-2"><Label htmlFor="client-industry">Industry</Label><Input id="client-industry" value={profile.industry} onChange={(event) => setField('industry', event.target.value)} /></div>
                <div className="space-y-2"><Label htmlFor="client-website">Website</Label><Input id="client-website" type="url" value={profile.website} onChange={(event) => setField('website', event.target.value)} /></div>
                <div className="space-y-2"><Label htmlFor="client-tax-id">Tax / GST reference</Label><Input id="client-tax-id" value={profile.taxId} onChange={(event) => setField('taxId', event.target.value)} /></div>
                <div className="space-y-2"><Label htmlFor="client-primary-contact">Primary contact</Label><Input id="client-primary-contact" value={profile.primaryContact} onChange={(event) => setField('primaryContact', event.target.value)} /></div>
                <div className="space-y-2"><Label htmlFor="client-primary-email">Business email</Label><Input id="client-primary-email" type="email" value={profile.primaryEmail} onChange={(event) => setField('primaryEmail', event.target.value)} /></div>
                <div className="space-y-2"><Label htmlFor="client-primary-phone">Phone</Label><Input id="client-primary-phone" type="tel" value={profile.primaryPhone} onChange={(event) => setField('primaryPhone', event.target.value)} /></div>
                <div className="space-y-2"><Label htmlFor="client-address">Billing address</Label><Input id="client-address" value={profile.billingAddress} onChange={(event) => setField('billingAddress', event.target.value)} /></div>
                <div className="sm:col-span-2"><Button type="submit">Save company profile</Button></div>
              </form>
            )}
          </CardContent>
        </Card>
        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><Users className="h-5 w-5 text-violet-700" />Portal contacts</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {clientContacts.map((contact) => (
                  <div key={contact.id} className="flex items-center justify-between gap-3 rounded-lg border p-3">
                    <div className="min-w-0"><p className="truncate font-medium">{contact.name}</p><p className="truncate text-sm text-slate-500">{contact.email} · {contact.access}</p></div>
                    <div className="flex shrink-0 items-center gap-2"><Badge variant={contact.status === 'Active' ? 'secondary' : 'outline'}>{contact.status}</Badge>{contact.access !== 'Administrator' && <Button variant="ghost" size="sm" onClick={() => void removeContact(contact)}>Remove</Button>}</div>
                  </div>
                ))}
              </div>
              <div className="grid gap-3 border-t pt-4 sm:grid-cols-2">
                <Input aria-label="New contact name" placeholder="Contact name" value={contacts.name} onChange={(event) => setContacts({ ...contacts, name: event.target.value })} />
                <Input aria-label="New contact email" type="email" placeholder="Business email" value={contacts.email} onChange={(event) => setContacts({ ...contacts, email: event.target.value })} />
                <Input aria-label="New contact role" placeholder="Role" value={contacts.role} onChange={(event) => setContacts({ ...contacts, role: event.target.value })} />
                <Select value={contacts.access} onValueChange={(value) => {
                  if (value === 'Project Viewer' || value === 'Finance' || value === 'Administrator') {
                    setContacts({ ...contacts, access: value });
                  }
                }}>
                  <SelectTrigger aria-label="New contact access"><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="Project Viewer">Project Viewer</SelectItem><SelectItem value="Finance">Finance</SelectItem><SelectItem value="Administrator">Administrator</SelectItem></SelectContent>
                </Select>
                <Button className="sm:col-span-2" onClick={() => void addContact()} disabled={contactsLoading}><Plus className="mr-2 h-4 w-4" />Add demo contact</Button>
              </div>
              <p className="text-xs text-slate-500">Added contacts are labeled demo-only. This does not create login accounts or send invitation emails.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><FileCheck2 className="h-5 w-5 text-emerald-700" />Verification documents</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-slate-600">Store a sample KYC, tax, or company verification file in this browser.</p>
              <DocumentUploadButton portal="client" category="Company Verification" onUploaded={(document) => setCompanyDocuments((current) => [document, ...current])}>
                <Plus className="mr-2 h-4 w-4" />Upload verification file
              </DocumentUploadButton>
              {companyDocuments.filter((document) => document.category === 'Company Verification').map((document) => <p key={document.id} className="break-all text-sm text-emerald-700">Saved locally: {document.name}</p>)}
              <p className="text-xs text-slate-500">Uploads are not transmitted to Rudrants or verified.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><Building2 className="h-5 w-5 text-violet-700" />Company branding</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-slate-600">Keep a company logo reference with your profile. Rudrants branding remains consistent across the portal.</p>
              <DocumentUploadButton portal="client" category="Company Branding" onUploaded={(document) => setCompanyDocuments((current) => [document, ...current])}>
                <Plus className="mr-2 h-4 w-4" />Upload logo file
              </DocumentUploadButton>
              {companyDocuments.filter((document) => document.category === 'Company Branding').map((document) => <p key={document.id} className="break-all text-sm text-violet-700">{document.name}</p>)}
              <p className="text-xs text-slate-500">Logo uploads are stored locally for this demo; they are not applied as a white-label theme.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </ClientModuleShell>
  );
}

export function ClientProposals({ onNavigate }: ClientModuleProps) {
  const { records: proposals, updateRecords, isLoading } = usePortalCollection<ClientProposal>('client', 'proposals', clientProposalSeed);
  const [selectedProposal, setSelectedProposal] = useState<ClientProposal | null>(null);
  const [revisionNote, setRevisionNote] = useState('');

  const updateProposalStatus = async (proposal: ClientProposal, status: ClientProposal['status']) => {
    if (status === 'Revision Requested' && !revisionNote.trim()) {
      toast.error('Add a note describing the proposal revision you need.');
      return;
    }
    try {
      const saved = await updateRecords((current) => current.map((item) => (
        item.id === proposal.id
          ? { ...item, status, clientNote: status === 'Revision Requested' ? revisionNote.trim() : item.clientNote }
          : item
      )));
      if (saved) {
        toast.success(`Proposal ${status.toLowerCase()} in this browser demo. No agreement was created.`);
        setSelectedProposal(null);
        setRevisionNote('');
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to update this proposal.');
    }
  };

  return (
    <ClientModuleShell onNavigate={onNavigate} title="Proposals & estimates" description="Review sample scopes, delivery estimates, and cost breakdowns. Decisions are recorded locally and are not contractual or sent to Rudrants.">
      <div className="space-y-4">
        {proposals.map((proposal) => (
          <Card key={proposal.id} className="overflow-hidden">
            <CardContent className="p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="rounded-xl bg-blue-50 p-3 text-blue-700"><FileText className="h-5 w-5" /></span>
                  <div><p className="font-semibold text-slate-900">{proposal.title}</p><p className="mt-1 text-sm text-slate-500">{proposal.id} · {proposal.project}</p><p className="mt-2 text-sm text-slate-600">Issued {new Date(proposal.issuedAt).toLocaleDateString()} · Valid until {new Date(proposal.validUntil).toLocaleDateString()}</p></div>
                </div>
                <Badge variant={proposal.status === 'Accepted' ? 'default' : proposal.status === 'Revision Requested' ? 'secondary' : proposal.status === 'Declined' ? 'destructive' : 'outline'}>{proposal.status}</Badge>
              </div>
              <div className="mt-5 grid gap-3 rounded-xl bg-slate-50 p-4 sm:grid-cols-3">
                <div><p className="text-xs uppercase tracking-wide text-slate-500">Estimated cost</p><p className="mt-1 text-lg font-semibold">${proposal.estimatedCost.toLocaleString()}</p></div>
                <div><p className="text-xs uppercase tracking-wide text-slate-500">Estimated delivery</p><p className="mt-1 text-lg font-semibold">{proposal.estimatedWeeks} weeks</p></div>
                <div><p className="text-xs uppercase tracking-wide text-slate-500">Deliverables</p><p className="mt-1 text-lg font-semibold">{proposal.deliverables.length} items</p></div>
              </div>
              {proposal.clientNote && <p className="mt-3 text-sm text-violet-700">Client note: {proposal.clientNote}</p>}
              <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="outline" onClick={() => setSelectedProposal(proposal)}>Review proposal</Button>
                <Button variant="outline" onClick={() => downloadDemoCsv(`${proposal.id.toLowerCase()}-estimate.csv`, ['Item', 'Amount'], proposal.costItems.map((item) => [item.description, item.amount]))}><Download className="mr-2 h-4 w-4" />Download estimate</Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {!isLoading && proposals.length === 0 && <Card><CardContent className="p-8 text-center text-sm text-slate-500">No proposals are available yet.</CardContent></Card>}
      </div>
      <Dialog open={selectedProposal !== null} onOpenChange={(open) => { if (!open) { setSelectedProposal(null); setRevisionNote(''); } }}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>{selectedProposal?.title}</DialogTitle><DialogDescription>{selectedProposal?.id} · {selectedProposal?.project}. Sample proposal details only; acceptance here is not a contract.</DialogDescription></DialogHeader>
          {selectedProposal && (
            <div className="space-y-4">
              <p className="text-sm leading-6 text-slate-700">{selectedProposal.approach}</p>
              <div><h3 className="mb-2 font-medium">Deliverables</h3><ul className="list-inside list-disc space-y-1 text-sm text-slate-600">{selectedProposal.deliverables.map((item) => <li key={item}>{item}</li>)}</ul></div>
              <div className="space-y-2 rounded-lg border p-4">{selectedProposal.costItems.map((item) => <div key={item.description} className="flex justify-between gap-3 text-sm"><span>{item.description}</span><span>${item.amount.toLocaleString()}</span></div>)}<div className="flex justify-between border-t pt-2 font-semibold"><span>Estimate</span><span>${selectedProposal.estimatedCost.toLocaleString()}</span></div></div>
              {selectedProposal.status !== 'Accepted' && selectedProposal.status !== 'Declined' && (
                <>
                  <div className="space-y-2"><Label htmlFor="proposal-revision-note">Revision note (required to request changes)</Label><Textarea id="proposal-revision-note" value={revisionNote} onChange={(event) => setRevisionNote(event.target.value)} rows={3} /></div>
                  <div className="flex flex-wrap justify-end gap-2">
                    <Button variant="outline" onClick={() => void updateProposalStatus(selectedProposal, 'Revision Requested')} disabled={isLoading}>Request revision</Button>
                    <Button variant="outline" onClick={() => void updateProposalStatus(selectedProposal, 'Declined')} disabled={isLoading}>Decline proposal</Button>
                    <Button onClick={() => void updateProposalStatus(selectedProposal, 'Accepted')} disabled={isLoading}>Accept estimate (demo)</Button>
                  </div>
                </>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </ClientModuleShell>
  );
}

export function ClientContracts({ onNavigate }: ClientModuleProps) {
  const { records: contracts, updateRecords, isLoading } = usePortalCollection<ClientContract>('client', 'contracts', clientContractSeed);
  const [selected, setSelected] = useState<ClientContract | null>(null);

  const markReviewed = async (contract: ClientContract) => {
    try {
      const reviewedAt = new Date().toISOString().slice(0, 10);
      const saved = await updateRecords((current) => current.map((item) => item.id === contract.id ? { ...item, status: 'Reviewed', reviewedAt } : item));
      if (saved) {
        toast.success('Review acknowledgement saved locally. No signature was applied.');
        setSelected(null);
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to save the review acknowledgement.');
    }
  };

  return (
    <ClientModuleShell onNavigate={onNavigate} title="Contracts & approvals" description="Review sample SOW and SLA records, including version and effective dates. This demo does not provide legal advice or electronic signatures.">
      <div className="space-y-4">
        {contracts.map((contract) => (
          <Card key={contract.id}>
            <CardContent className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div className="flex items-start gap-3">
                <span className="rounded-xl bg-indigo-50 p-3 text-indigo-700"><FileCheck2 className="h-5 w-5" /></span>
                <div><p className="font-semibold text-slate-900">{contract.title}</p><p className="mt-1 text-sm text-slate-500">{contract.id} · {contract.type} · v{contract.version}</p><p className="mt-1 text-sm text-slate-500">{contract.project}</p></div>
              </div>
              <div className="flex flex-wrap items-center gap-2"><Badge variant={contract.status === 'Reviewed' ? 'secondary' : 'outline'}>{contract.status}</Badge><Button variant="outline" onClick={() => setSelected(contract)}>View details</Button></div>
            </CardContent>
          </Card>
        ))}
        {!isLoading && contracts.length === 0 && <Card><CardContent className="p-8 text-center text-sm text-slate-500">No contract records are available.</CardContent></Card>}
      </div>
      <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent>
          <DialogHeader><DialogTitle>{selected?.title}</DialogTitle><DialogDescription>{selected?.id} · version {selected?.version}. Sample metadata only; review is not an electronic signature.</DialogDescription></DialogHeader>
          {selected && <div className="space-y-4"><p className="text-sm leading-6 text-slate-700">{selected.summary}</p><dl className="grid gap-3 rounded-lg bg-slate-50 p-4 sm:grid-cols-2"><div><dt className="text-xs text-slate-500">Effective date</dt><dd className="font-medium">{new Date(`${selected.effectiveDate}T00:00:00`).toLocaleDateString()}</dd></div><div><dt className="text-xs text-slate-500">Expiry date</dt><dd className="font-medium">{new Date(`${selected.expiryDate}T00:00:00`).toLocaleDateString()}</dd></div></dl><div className="flex flex-wrap justify-end gap-2"><Button variant="outline" onClick={() => downloadDemoCsv(`${selected.id.toLowerCase()}-sample-summary.csv`, ['Document', 'Project', 'Type', 'Version', 'Summary'], [[selected.title, selected.project, selected.type, selected.version, selected.summary]])}><Download className="mr-2 h-4 w-4" />Download summary</Button>{selected.status !== 'Reviewed' && <Button onClick={() => void markReviewed(selected)} disabled={isLoading}><BadgeCheck className="mr-2 h-4 w-4" />Mark reviewed</Button>}</div></div>}
        </DialogContent>
      </Dialog>
    </ClientModuleShell>
  );
}

export function ClientMessages({ onNavigate }: ClientModuleProps) {
  const [project, setProject] = useState(clientProjectSeed[0]?.name ?? '');
  const [message, setMessage] = useState('');
  const [meetingDialogOpen, setMeetingDialogOpen] = useState(false);
  const [meetingTopic, setMeetingTopic] = useState('');
  const [meetingTime, setMeetingTime] = useState('');
  const { records: messages, updateRecords, isLoading } = usePortalCollection<ClientProjectMessage>('client', 'project-messages', clientProjectMessageSeed);
  const { records: meetings, updateRecords: updateMeetings, isLoading: meetingsLoading } = usePortalCollection<ClientMeetingRequest>('client', 'meeting-requests', clientMeetingRequestSeed);
  const projectMessages = messages.filter((item) => item.project === project).sort((a, b) => a.sentAt.localeCompare(b.sentAt));

  const sendMessage = async () => {
    if (!message.trim() || !project) {
      toast.error('Choose a project and enter a message.');
      return;
    }
    try {
      const sentAt = new Date().toISOString();
      const saved = await updateRecords((current) => [...current, {
        id: crypto.randomUUID(),
        project,
        sender: 'Jordan Lee',
        senderType: 'Client',
        message: message.trim(),
        sentAt,
      }]);
      if (saved) {
        setMessage('');
        toast.success('Message saved in this browser demo. No email or external notification was sent.');
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to save your message.');
    }
  };

  const requestMeeting = async () => {
    const requestedAt = new Date(meetingTime);
    if (!meetingTopic.trim() || !meetingTime || Number.isNaN(requestedAt.getTime()) || requestedAt.getTime() <= Date.now()) {
      toast.error('Enter a meeting topic and a future date and time.');
      return;
    }
    try {
      const saved = await updateMeetings((current) => [{
        id: `MEET-${Date.now()}`,
        project,
        topic: meetingTopic.trim(),
        requestedAt: requestedAt.toISOString(),
        status: 'Requested',
      }, ...current]);
      if (saved) {
        setMeetingTopic('');
        setMeetingTime('');
        setMeetingDialogOpen(false);
        toast.success('Meeting request saved locally. No calendar invitation was sent.');
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to save the meeting request.');
    }
  };

  return (
    <ClientModuleShell onNavigate={onNavigate} title="Project communications" description="Keep project conversations in a project-specific thread. Messages are stored only in this browser and are not delivered to a project manager.">
      <Card>
        <CardHeader className="flex flex-wrap flex-row items-center justify-between gap-3">
          <CardTitle className="flex items-center gap-2"><MessageSquare className="h-5 w-5 text-blue-700" />Project discussion</CardTitle>
          <div className="flex w-full flex-wrap gap-2 sm:w-auto">
            <Select value={project} onValueChange={setProject}><SelectTrigger aria-label="Select project" className="min-w-52 flex-1 sm:w-64"><SelectValue /></SelectTrigger><SelectContent>{clientProjectSeed.map((item) => <SelectItem key={item.id} value={item.name}>{item.name}</SelectItem>)}</SelectContent></Select>
            <Button variant="outline" onClick={() => setMeetingDialogOpen(true)}><Calendar className="mr-2 h-4 w-4" />Request meeting</Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4 max-h-[460px] min-h-56 space-y-3 overflow-y-auto rounded-xl bg-slate-50 p-4">
            {projectMessages.map((item) => (
              <div key={item.id} className={`max-w-[90%] rounded-xl border p-4 sm:max-w-[75%] ${item.senderType === 'Client' ? 'ml-auto border-blue-100 bg-blue-50' : 'bg-white'}`}>
                <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-sm font-semibold text-slate-800">{item.sender} <span className="font-normal text-slate-500">· {item.senderType}</span></p><time className="text-xs text-slate-500">{new Date(item.sentAt).toLocaleString()}</time></div>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700">{item.message}</p>
              </div>
            ))}
            {projectMessages.length === 0 && <p className="py-12 text-center text-sm text-slate-500">No messages in this project thread yet.</p>}
          </div>
          <div className="space-y-2"><Label htmlFor="client-project-message">Add to the discussion</Label><Textarea id="client-project-message" value={message} onChange={(event) => setMessage(event.target.value)} rows={3} placeholder="Write a project update or question…" /><Button onClick={() => void sendMessage()} disabled={isLoading || !message.trim()}><Send className="mr-2 h-4 w-4" />Save message</Button></div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Meeting requests</CardTitle><p className="text-sm text-slate-500">Local requests do not create calendar events or send invitations.</p></CardHeader>
        <CardContent className="space-y-3">
          {meetings.map((meeting) => <div key={meeting.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4"><div><p className="font-medium text-slate-800">{meeting.topic}</p><p className="mt-1 text-sm text-slate-500">{meeting.project} · {new Date(meeting.requestedAt).toLocaleString()}</p></div><Badge variant="secondary">{meeting.status}</Badge></div>)}
          {!meetingsLoading && meetings.length === 0 && <p className="text-sm text-slate-500">No meeting requests yet.</p>}
        </CardContent>
      </Card>
      <Dialog open={meetingDialogOpen} onOpenChange={setMeetingDialogOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Request a project meeting</DialogTitle><DialogDescription>Your local demo request does not reserve a real calendar time or notify attendees.</DialogDescription></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2"><Label htmlFor="meeting-topic">Meeting topic</Label><Input id="meeting-topic" value={meetingTopic} onChange={(event) => setMeetingTopic(event.target.value)} placeholder="e.g. Sprint review and next steps" /></div>
            <div className="space-y-2"><Label htmlFor="meeting-time">Preferred date and time</Label><Input id="meeting-time" type="datetime-local" value={meetingTime} onChange={(event) => setMeetingTime(event.target.value)} /></div>
            <Button className="w-full" onClick={() => void requestMeeting()} disabled={meetingsLoading}>Save meeting request</Button>
          </div>
        </DialogContent>
      </Dialog>
    </ClientModuleShell>
  );
}

export function ClientChangeRequests({ onNavigate }: ClientModuleProps) {
  const [project, setProject] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [budgetImpact, setBudgetImpact] = useState('');
  const [timelineImpact, setTimelineImpact] = useState('');
  const [decisionTarget, setDecisionTarget] = useState<{ request: ClientChangeRequest; status: 'Approved' | 'Declined' } | null>(null);
  const { records: requests, updateRecords, isLoading } = usePortalCollection<ClientChangeRequest>('client', 'change-requests', clientChangeRequestSeed);
  const { records: projects } = usePortalCollection<ClientProject>('client', 'projects', clientProjectSeed);

  const submitChange = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsedBudget = budgetImpact.trim() ? Number(budgetImpact) : null;
    if (!project || !title.trim() || !description.trim() || !timelineImpact) {
      toast.error('Complete all required change request fields.');
      return;
    }
    if (parsedBudget !== null && (!Number.isFinite(parsedBudget) || parsedBudget < 0)) {
      toast.error('Estimated budget impact must be zero or a positive amount.');
      return;
    }
    try {
      const saved = await updateRecords((current) => [{
        id: `CR-${new Date().getFullYear()}-${String(current.length + 1).padStart(3, '0')}`,
        project,
        title: title.trim(),
        description: description.trim(),
        estimatedBudgetImpact: parsedBudget,
        timelineImpact,
        status: 'Submitted',
        createdAt: new Date().toISOString(),
      }, ...current]);
      if (saved) {
        setTitle('');
        setDescription('');
        setBudgetImpact('');
        setTimelineImpact('');
        toast.success('Change request saved locally. No scope or estimate has been approved.');
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to save the change request.');
    }
  };

  const decideChangeEstimate = async () => {
    if (!decisionTarget) return;
    try {
      const saved = await updateRecords((current) => current.map((item) => (
        item.id === decisionTarget.request.id ? { ...item, status: decisionTarget.status } : item
      )));
      if (saved) {
        toast.success(`Estimate ${decisionTarget.status.toLowerCase()} in this browser demo; project scope was not changed.`);
        setDecisionTarget(null);
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to save the estimate decision.');
    }
  };

  return (
    <ClientModuleShell onNavigate={onNavigate} title="Change requests" description="Propose additional scope or adjustments and track their demo status. Submitting a request does not change the project scope or authorize additional charges.">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Card>
          <CardHeader><CardTitle>Submit a scope change</CardTitle></CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={(event) => void submitChange(event)}>
              <div className="space-y-2"><Label htmlFor="change-project">Project</Label><Select value={project} onValueChange={setProject}><SelectTrigger id="change-project"><SelectValue placeholder="Select project" /></SelectTrigger><SelectContent>{projects.map((item) => <SelectItem key={item.id} value={item.name}>{item.name}</SelectItem>)}</SelectContent></Select></div>
              <div className="space-y-2"><Label htmlFor="change-title">Change title</Label><Input id="change-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. Add data export workflow" /></div>
              <div className="space-y-2"><Label htmlFor="change-description">Business reason and expected outcome</Label><Textarea id="change-description" rows={4} value={description} onChange={(event) => setDescription(event.target.value)} /></div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2"><Label htmlFor="change-budget">Estimated budget impact (USD)</Label><Input id="change-budget" type="number" min="0" step="100" value={budgetImpact} onChange={(event) => setBudgetImpact(event.target.value)} placeholder="To be estimated" /></div>
                <div className="space-y-2"><Label htmlFor="change-timeline">Expected timeline impact</Label><Select value={timelineImpact} onValueChange={setTimelineImpact}><SelectTrigger id="change-timeline"><SelectValue placeholder="Select impact" /></SelectTrigger><SelectContent><SelectItem value="No expected change">No expected change</SelectItem><SelectItem value="Under 2 weeks">Under 2 weeks</SelectItem><SelectItem value="2-4 weeks">2-4 weeks</SelectItem><SelectItem value="Needs assessment">Needs assessment</SelectItem></SelectContent></Select></div>
              </div>
              <Button type="submit" disabled={isLoading}><Plus className="mr-2 h-4 w-4" />Submit change request</Button>
            </form>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Request history</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {requests.map((item) => (
              <div key={item.id} className="rounded-xl border p-4">
                <div className="flex flex-wrap items-start justify-between gap-2"><div><p className="font-semibold text-slate-800">{item.title}</p><p className="mt-1 text-sm text-slate-500">{item.id} · {item.project}</p></div><Badge variant={item.status === 'Approved' ? 'default' : item.status === 'Declined' ? 'destructive' : 'secondary'}>{item.status}</Badge></div>
                <p className="mt-3 whitespace-pre-wrap text-sm text-slate-600">{item.description}</p>
                <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500"><span>Budget: {item.estimatedBudgetImpact === null ? 'Estimate needed' : `$${item.estimatedBudgetImpact.toLocaleString()}`}</span><span>Timeline: {item.timelineImpact}</span><span>Submitted {new Date(item.createdAt).toLocaleDateString()}</span></div>
                {item.status === 'Estimate Provided' && (
                  <div className="mt-4 flex flex-wrap gap-2 border-t pt-3">
                    <Button size="sm" onClick={() => setDecisionTarget({ request: item, status: 'Approved' })}>Approve estimate (demo)</Button>
                    <Button size="sm" variant="outline" onClick={() => setDecisionTarget({ request: item, status: 'Declined' })}>Decline estimate</Button>
                  </div>
                )}
              </div>
            ))}
            {!isLoading && requests.length === 0 && <p className="rounded-lg border border-dashed p-8 text-center text-sm text-slate-500">No change requests yet.</p>}
          </CardContent>
        </Card>
      </div>
      <Dialog open={decisionTarget !== null} onOpenChange={(open) => { if (!open) setDecisionTarget(null); }}>
        <DialogContent>
          <DialogHeader><DialogTitle>{decisionTarget?.status === 'Approved' ? 'Approve this estimate?' : 'Decline this estimate?'}</DialogTitle><DialogDescription>This records your demo choice in this browser only. It does not authorize work, change the project scope, or create a real charge.</DialogDescription></DialogHeader>
          <div className="rounded-lg bg-slate-50 p-4"><p className="font-medium">{decisionTarget?.request.title}</p><p className="mt-1 text-sm text-slate-600">{decisionTarget?.request.project} · estimated ${decisionTarget?.request.estimatedBudgetImpact?.toLocaleString() ?? 'Not provided'}</p></div>
          <div className="flex justify-end gap-2"><Button variant="outline" onClick={() => setDecisionTarget(null)}>Cancel</Button><Button onClick={() => void decideChangeEstimate()} disabled={isLoading}>{decisionTarget?.status === 'Approved' ? 'Confirm demo approval' : 'Confirm demo decline'}</Button></div>
        </DialogContent>
      </Dialog>
    </ClientModuleShell>
  );
}

export function ClientReports({ onNavigate }: ClientModuleProps) {
  const { records: projects } = usePortalCollection<ClientProject>('client', 'projects', clientProjectSeed);
  const { records: invoices } = usePortalCollection('client', 'invoices', clientInvoiceSeed);
  const { records: tickets } = usePortalCollection<ClientSupportTicket>('client', 'support-tickets', clientSupportTicketSeed);
  const budget = projects.reduce((total, project) => total + project.budget, 0);
  const spent = projects.reduce((total, project) => total + project.spent, 0);
  const paid = invoices.filter((invoice) => invoice.status === 'Paid').reduce((total, invoice) => total + invoice.amount, 0);
  const outstanding = invoices.filter((invoice) => invoice.status !== 'Paid').reduce((total, invoice) => total + invoice.amount, 0);
  const openTickets = tickets.filter((ticket) => ticket.status !== 'Resolved').length;
  const completion = projects.length ? Math.round(projects.reduce((sum, project) => sum + project.progress, 0) / projects.length) : 0;

  return (
    <ClientModuleShell onNavigate={onNavigate} title="Reports & analytics" description="Review a transparent snapshot calculated from the sample projects, invoices, and support records stored in this browser.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Portfolio budget', value: `$${budget.toLocaleString()}`, color: 'from-blue-600 to-indigo-700' },
          { label: 'Budget consumed', value: `$${spent.toLocaleString()}`, color: 'from-emerald-600 to-teal-700' },
          { label: 'Outstanding invoices', value: `$${outstanding.toLocaleString()}`, color: 'from-amber-600 to-orange-700' },
          { label: 'Average project progress', value: `${completion}%`, color: 'from-violet-600 to-purple-800' },
        ].map((item) => (
          <Card key={item.label} className={`border-0 bg-gradient-to-br ${item.color} text-white shadow-md`}>
            <CardContent className="p-5"><p className="text-sm text-white/80">{item.label}</p><p className="mt-2 text-2xl font-semibold">{item.value}</p></CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Project delivery</CardTitle></CardHeader>
          <CardContent className="space-y-5">
            {projects.map((project) => (
              <div key={project.id}>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm"><span className="font-medium text-slate-800">{project.name}</span><span className="text-slate-500">{project.progress}% · {project.status}</span></div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" style={{ width: `${Math.min(100, Math.max(0, project.progress))}%` }} /></div>
                <p className="mt-1 text-xs text-slate-500">Spent ${project.spent.toLocaleString()} of ${project.budget.toLocaleString()} budget</p>
              </div>
            ))}
            {projects.length === 0 && <p className="text-sm text-slate-500">No project data is available.</p>}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Account activity summary</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg bg-emerald-50 p-4"><span className="text-sm text-slate-700">Paid invoices</span><span className="font-semibold text-emerald-800">${paid.toLocaleString()}</span></div>
            <div className="flex items-center justify-between rounded-lg bg-amber-50 p-4"><span className="text-sm text-slate-700">Open support tickets</span><span className="font-semibold text-amber-800">{openTickets}</span></div>
            <div className="flex items-center justify-between rounded-lg bg-blue-50 p-4"><span className="text-sm text-slate-700">Active projects</span><span className="font-semibold text-blue-800">{projects.filter((project) => project.status !== 'Completed').length}</span></div>
            <p className="text-xs leading-5 text-slate-500">These totals reflect illustrative browser-local records, not live financial or delivery reporting.</p>
          </CardContent>
        </Card>
      </div>
      <Button onClick={() => downloadDemoCsv('rudrants-client-portfolio-report.csv', ['Project', 'Status', 'Progress', 'Budget', 'Spent', 'Target Date'], projects.map((project) => [project.name, project.status, `${project.progress}%`, project.budget, project.spent, project.endDate]))}>
        <Download className="mr-2 h-4 w-4" />Download portfolio CSV
      </Button>
    </ClientModuleShell>
  );
}

const helpArticles = [
  { title: 'How to request a new project', category: 'Projects', answer: 'Open Services Catalog, choose a service, complete the project need, budget range, and target timeline, then save the consultation request.' },
  { title: 'How to review a project deliverable', category: 'Approvals', answer: 'Open My Projects, choose the project in Review, open Milestones, and review the deliverable. A change request requires a note.' },
  { title: 'How to share a document', category: 'Documents', answer: 'Use Documents to upload a file. Uploaded files remain in this browser demo and are not shared with a real delivery team.' },
  { title: 'How invoice payment works in this demo', category: 'Billing', answer: 'Invoices supports a simulated payment status update only. No payment method is collected and no money is moved.' },
  { title: 'How to contact support', category: 'Support', answer: 'Create a ticket in Support Tickets and add updates to the ticket thread. No real service desk is notified.' },
];

export function ClientHelpCenter({ onNavigate }: ClientModuleProps) {
  const [search, setSearch] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const { records: projects } = usePortalCollection<ClientProject>('client', 'projects', clientProjectSeed);
  const { records: invoices } = usePortalCollection('client', 'invoices', clientInvoiceSeed);
  const { records: tickets } = usePortalCollection<ClientSupportTicket>('client', 'support-tickets', clientSupportTicketSeed);
  const matchingArticles = helpArticles.filter((article) => `${article.title} ${article.category} ${article.answer}`.toLowerCase().includes(search.trim().toLowerCase()));

  const askAssistant = () => {
    const query = question.trim().toLowerCase();
    if (!query) {
      toast.error('Enter a question about projects, milestones, billing, or support.');
      return;
    }
    if (query.includes('invoice') || query.includes('billing') || query.includes('payment')) {
      const openAmount = invoices.filter((invoice) => invoice.status !== 'Paid').reduce((sum, invoice) => sum + invoice.amount, 0);
      setAnswer(`The sample account has ${invoices.filter((invoice) => invoice.status !== 'Paid').length} unpaid invoice(s) totaling $${openAmount.toLocaleString()}. Invoice statuses are illustrative and payments are not processed.`);
    } else if (query.includes('ticket') || query.includes('support')) {
      const open = tickets.filter((ticket) => ticket.status !== 'Resolved');
      setAnswer(`There are ${open.length} unresolved sample support ticket(s): ${open.map((ticket) => `${ticket.id} (${ticket.status})`).join(', ') || 'none'}. This helper does not contact the service desk.`);
    } else if (query.includes('milestone') || query.includes('approval') || query.includes('deliverable')) {
      const reviewProjects = projects.filter((project) => project.status === 'Review');
      setAnswer(reviewProjects.length
        ? `Projects awaiting client review: ${reviewProjects.map((project) => `${project.name} (${project.milestones.filter((milestone) => !milestone.completed).map((milestone) => milestone.name).join(', ') || 'review in progress'})`).join('; ')}.`
        : 'No sample projects are currently marked for client review.');
    } else if (query.includes('project') || query.includes('progress') || query.includes('status')) {
      setAnswer(projects.map((project) => `${project.name}: ${project.progress}% complete, status ${project.status}, target ${new Date(`${project.endDate}T00:00:00`).toLocaleDateString()}.`).join(' '));
    } else {
      setAnswer('I can summarize the sample project status, milestone approvals, invoices, and support tickets. For other requests, use the relevant module or create a support ticket.');
    }
  };

  return (
    <ClientModuleShell onNavigate={onNavigate} title="Help center & project assistant" description="Search practical portal guidance or ask the local project helper about the sample records. No external AI model or knowledge service is connected.">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><BookOpen className="h-5 w-5 text-blue-700" />Knowledge base</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="relative"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><Input className="pl-9" aria-label="Search help articles" placeholder="Search projects, approvals, billing…" value={search} onChange={(event) => setSearch(event.target.value)} /></div>
            <div className="space-y-3">
              {matchingArticles.map((article) => <details key={article.title} className="group rounded-lg border p-4"><summary className="cursor-pointer list-none font-medium text-slate-800">{article.title}<span className="ml-2 text-xs font-normal text-blue-700">{article.category}</span></summary><p className="mt-3 text-sm leading-6 text-slate-600">{article.answer}</p></details>)}
              {matchingArticles.length === 0 && <p className="rounded-lg border border-dashed p-6 text-center text-sm text-slate-500">No articles match that search.</p>}
            </div>
          </CardContent>
        </Card>
        <Card className="border-violet-200">
          <CardHeader><CardTitle className="flex items-center gap-2"><WandSparkles className="h-5 w-5 text-violet-700" />Project assistant <Badge variant="secondary">Demo</Badge></CardTitle><p className="text-sm text-slate-500">Rule-based answers from local sample projects, invoices, and tickets.</p></CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg bg-violet-50 p-3 text-xs leading-5 text-violet-900">Not connected to an AI model. Answers are generated from the demo records visible in this browser.</div>
            <div className="flex flex-wrap gap-2">{['What projects need review?', 'Show unpaid invoices', 'How many open tickets?'].map((prompt) => <Button key={prompt} variant="outline" size="sm" onClick={() => { setQuestion(prompt); }} className="whitespace-normal">{prompt}</Button>)}</div>
            <div className="space-y-2"><Label htmlFor="client-assistant-question">Ask about this demo account</Label><Textarea id="client-assistant-question" rows={3} value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="e.g. What is the status of the cloud migration?" /><Button onClick={askAssistant}><WandSparkles className="mr-2 h-4 w-4" />Get local summary</Button></div>
            {answer && <div aria-live="polite" className="rounded-xl border border-violet-100 bg-white p-4 text-sm leading-6 text-slate-700"><p className="mb-1 font-semibold text-violet-800">Demo summary</p>{answer}</div>}
            <Button variant="outline" onClick={() => onNavigate('client-portal-tickets')}><Headphones className="mr-2 h-4 w-4" />Open support tickets</Button>
          </CardContent>
        </Card>
      </div>
    </ClientModuleShell>
  );
}
