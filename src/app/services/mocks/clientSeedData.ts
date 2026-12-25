export interface ClientSupportTicket {
  id: string;
  subject: string;
  category: string;
  priority: string;
  status: string;
  createdDate: string;
  lastUpdate: string;
  assignedTo: string;
  messages: number;
  description?: string;
  updates?: string[];
}

export const clientSupportTicketSeed: ClientSupportTicket[] = [
  {
    id: 'TKT-456',
    subject: 'API Integration Issue',
    category: 'Technical',
    priority: 'High',
    status: 'Open',
    createdDate: '2026-12-22',
    lastUpdate: '2026-12-24',
    assignedTo: 'John Smith',
    messages: 3,
    description: 'The staging API integration is returning intermittent timeout responses.',
    updates: ['Ticket created by Acme Corporation.', 'Support is reviewing the integration logs.'],
  },
  {
    id: 'TKT-457',
    subject: 'Dashboard Access Request',
    category: 'Access',
    priority: 'Medium',
    status: 'In Progress',
    createdDate: '2026-12-21',
    lastUpdate: '2026-12-24',
    assignedTo: 'Sarah Johnson',
    messages: 5,
    description: 'Please add two client team members to the project dashboard.',
    updates: ['Access request received.', 'The project owner is verifying the requested users.'],
  },
  {
    id: 'TKT-458',
    subject: 'Feature Request - Export Functionality',
    category: 'Feature Request',
    priority: 'Low',
    status: 'Resolved',
    createdDate: '2026-12-19',
    lastUpdate: '2026-12-22',
    assignedTo: 'Michael Chen',
    messages: 8,
    description: 'Request to export project reports as CSV.',
    updates: ['The report export option is available in the project workspace.'],
  },
  {
    id: 'TKT-455',
    subject: 'Performance Issue on Mobile',
    category: 'Bug',
    priority: 'High',
    status: 'In Progress',
    createdDate: '2026-12-17',
    lastUpdate: '2026-12-23',
    assignedTo: 'Emily Rodriguez',
    messages: 12,
    description: 'The project dashboard takes longer to load on mobile devices.',
    updates: ['The team is checking the mobile performance report.'],
  },
];

export interface ClientInvoiceItem {
  description: string;
  amount: number;
}

export interface ClientInvoice {
  id: string;
  project: string;
  amount: number;
  issueDate: string;
  dueDate: string;
  paidDate: string | null;
  status: 'Paid' | 'Pending' | 'Overdue';
  items: ClientInvoiceItem[];
  paymentReference?: string;
}

export const clientInvoiceSeed: ClientInvoice[] = [
  {
    id: 'INV-2026-001', project: 'Cloud Migration', amount: 15000, issueDate: '2026-11-01', dueDate: '2026-11-15', paidDate: '2026-11-10', status: 'Paid',
    items: [{ description: 'Development Hours (80 hrs)', amount: 12000 }, { description: 'Infrastructure Setup', amount: 2000 }, { description: 'Documentation', amount: 1000 }],
  },
  {
    id: 'INV-2026-002', project: 'Mobile App Development', amount: 22500, issueDate: '2026-12-15', dueDate: '2026-12-30', paidDate: null, status: 'Pending',
    items: [{ description: 'Design Phase Completion', amount: 10000 }, { description: 'Backend Development (Phase 1)', amount: 12500 }],
  },
  {
    id: 'INV-2026-003', project: 'Data Analytics Platform', amount: 18000, issueDate: '2026-12-10', dueDate: '2026-12-24', paidDate: null, status: 'Overdue',
    items: [{ description: 'Development Hours (120 hrs)', amount: 15000 }, { description: 'Testing & QA', amount: 3000 }],
  },
  {
    id: 'INV-2026-004', project: 'Cloud Migration', amount: 20000, issueDate: '2026-10-01', dueDate: '2026-10-15', paidDate: '2026-10-14', status: 'Paid',
    items: [{ description: 'Development Hours (100 hrs)', amount: 15000 }, { description: 'Cloud Resources', amount: 3000 }, { description: 'Support & Maintenance', amount: 2000 }],
  },
];

export interface ClientProject {
  id: number;
  name: string;
  status: string;
  progress: number;
  startDate: string;
  endDate: string;
  team: number;
  budget: number;
  spent: number;
  projectManager?: string;
  technologyStack?: string[];
  healthStatus?: 'On Track' | 'At Risk' | 'Needs Review';
  description: string;
  milestones: Array<{
    name: string;
    completed: boolean;
    reviewStatus?: 'Approved' | 'Changes Requested';
    clientFeedback?: string;
    clientSatisfaction?: number;
    reviewedAt?: string;
  }>;
  recentUpdates: Array<{ date: string; update: string }>;
}

export const clientProjectSeed: ClientProject[] = [
  {
    id: 1, name: 'Cloud Migration Project', status: 'In Progress', progress: 75, startDate: '2026-06-01', endDate: '2027-02-15', team: 8, budget: 150000, spent: 112500, projectManager: 'Sarah Johnson', technologyStack: ['AWS', 'Kubernetes', 'PostgreSQL'], healthStatus: 'On Track',
    description: 'Migration of on-premise infrastructure to AWS cloud platform',
    milestones: [{ name: 'Infrastructure Setup', completed: true }, { name: 'Data Migration', completed: true }, { name: 'Application Testing', completed: false }, { name: 'Go-Live', completed: false }],
    recentUpdates: [{ date: '2026-12-22', update: 'Completed data migration for production database' }, { date: '2026-12-18', update: 'Started UAT phase with client team' }],
  },
  {
    id: 2, name: 'Mobile App Development', status: 'In Progress', progress: 45, startDate: '2026-08-15', endDate: '2027-05-30', team: 6, budget: 200000, spent: 90000, projectManager: 'Michael Chen', technologyStack: ['React Native', 'Node.js', 'PostgreSQL'], healthStatus: 'On Track',
    description: 'Native iOS and Android application for customer engagement',
    milestones: [{ name: 'Design Completion', completed: true }, { name: 'Backend Development', completed: false }, { name: 'Mobile Development', completed: false }, { name: 'Beta Testing', completed: false }],
    recentUpdates: [{ date: '2026-12-20', update: 'Completed UI/UX design review' }, { date: '2026-12-16', update: 'Backend API development in progress' }],
  },
  {
    id: 3, name: 'Data Analytics Platform', status: 'Review', progress: 90, startDate: '2026-04-01', endDate: '2027-01-25', team: 5, budget: 180000, spent: 162000, projectManager: 'Sarah Johnson', technologyStack: ['Python', 'FastAPI', 'PostgreSQL', 'Power BI'], healthStatus: 'Needs Review',
    description: 'Business intelligence dashboard with real-time analytics',
    milestones: [{ name: 'Requirements Gathering', completed: true }, { name: 'Development', completed: true }, { name: 'Testing & QA', completed: true }, { name: 'Deployment', completed: false }],
    recentUpdates: [{ date: '2026-12-21', update: 'Final QA round completed successfully' }, { date: '2026-12-17', update: 'Preparing for production deployment' }],
  },
];

export interface ClientProjectRequest {
  id: string;
  name: string;
  description: string;
  status: 'Requested' | 'Under Review' | 'Proposal Sent' | 'Approved' | 'Rejected';
  createdAt: string;
  service?: string;
  budgetRange?: string;
  targetTimeline?: string;
  technologyPreferences?: string;
  requirementDocumentId?: string;
}

export const clientProjectRequestSeed: ClientProjectRequest[] = [];

export interface ClientCompanyProfile {
  companyName: string;
  industry: string;
  website: string;
  billingAddress: string;
  taxId: string;
  primaryContact: string;
  primaryEmail: string;
  primaryPhone: string;
}

export const clientCompanyProfileSeed: ClientCompanyProfile = {
  companyName: 'Acme Corporation',
  industry: 'Technology',
  website: 'https://acme.example',
  billingAddress: '100 Market Street, San Francisco, CA 94105',
  taxId: 'DEMO-TAX-1042',
  primaryContact: 'Jordan Lee',
  primaryEmail: 'client@example.com',
  primaryPhone: '+1 (415) 555-0184',
};

export interface ClientContact {
  id: string;
  name: string;
  email: string;
  role: string;
  access: 'Administrator' | 'Project Viewer' | 'Finance';
  status: 'Active' | 'Demo-only';
}

export const clientContactSeed: ClientContact[] = [
  { id: 'contact-1', name: 'Jordan Lee', email: 'client@example.com', role: 'Primary contact', access: 'Administrator', status: 'Active' },
  { id: 'contact-2', name: 'Morgan Patel', email: 'morgan@acme.example', role: 'Finance lead', access: 'Finance', status: 'Active' },
];

export interface ClientProposal {
  id: string;
  project: string;
  title: string;
  status: 'Awaiting Review' | 'Revision Requested' | 'Accepted' | 'Declined';
  issuedAt: string;
  validUntil: string;
  estimatedCost: number;
  estimatedWeeks: number;
  approach: string;
  deliverables: string[];
  costItems: ClientInvoiceItem[];
  clientNote?: string;
}

export const clientProposalSeed: ClientProposal[] = [
  {
    id: 'PROP-2026-014',
    project: 'Data Analytics Platform',
    title: 'Production rollout and enablement',
    status: 'Awaiting Review',
    issuedAt: '2026-12-18',
    validUntil: '2027-01-18',
    estimatedCost: 42000,
    estimatedWeeks: 6,
    approach: 'Complete production deployment, validate data refresh and access controls, and provide administrator enablement.',
    deliverables: ['Production deployment plan', 'Role-based access configuration', 'Admin handover workshop'],
    costItems: [
      { description: 'Deployment engineering', amount: 24000 },
      { description: 'Security and data validation', amount: 12000 },
      { description: 'Documentation and enablement', amount: 6000 },
    ],
  },
  {
    id: 'PROP-2026-011',
    project: 'Mobile App Development',
    title: 'Accessibility and usability improvements',
    status: 'Revision Requested',
    issuedAt: '2026-12-10',
    validUntil: '2027-01-10',
    estimatedCost: 18500,
    estimatedWeeks: 3,
    approach: 'Improve keyboard accessibility, screen reader labels, and mobile interaction consistency across core user journeys.',
    deliverables: ['Accessibility review', 'Prioritized remediation', 'Updated component patterns'],
    costItems: [
      { description: 'Accessibility audit', amount: 6500 },
      { description: 'Interface remediation', amount: 9000 },
      { description: 'Verification report', amount: 3000 },
    ],
    clientNote: 'Please include a short walkthrough of the accessibility findings.',
  },
];

export interface ClientContract {
  id: string;
  title: string;
  project: string;
  type: 'Statement of Work' | 'Service Level Agreement' | 'Non-disclosure Agreement';
  version: string;
  status: 'Review Required' | 'Reviewed';
  effectiveDate: string;
  expiryDate: string;
  summary: string;
  reviewedAt?: string;
}

export const clientContractSeed: ClientContract[] = [
  {
    id: 'DOC-SOW-026',
    title: 'Cloud Migration Statement of Work',
    project: 'Cloud Migration Project',
    type: 'Statement of Work',
    version: '2.1',
    status: 'Reviewed',
    effectiveDate: '2026-06-01',
    expiryDate: '2027-02-15',
    summary: 'Defines migration scope, delivery phases, assumptions, and acceptance criteria for the cloud migration engagement.',
    reviewedAt: '2026-06-03',
  },
  {
    id: 'DOC-SLA-011',
    title: 'Application Support Service Levels',
    project: 'Mobile App Development',
    type: 'Service Level Agreement',
    version: '1.0',
    status: 'Review Required',
    effectiveDate: '2027-01-01',
    expiryDate: '2027-12-31',
    summary: 'Proposed support coverage, response targets, escalation contacts, and service review cadence.',
  },
];

export interface ClientProjectMessage {
  id: string;
  project: string;
  sender: string;
  senderType: 'Client' | 'Rudrants';
  message: string;
  sentAt: string;
}

export const clientProjectMessageSeed: ClientProjectMessage[] = [
  { id: 'msg-1', project: 'Cloud Migration Project', sender: 'Sarah Johnson', senderType: 'Rudrants', message: 'The production database migration is complete. The team is preparing the UAT checklist for your review.', sentAt: '2026-12-22T10:30:00.000Z' },
  { id: 'msg-2', project: 'Cloud Migration Project', sender: 'Jordan Lee', senderType: 'Client', message: 'Thanks. Please include the rollback steps in the UAT handoff.', sentAt: '2026-12-22T14:15:00.000Z' },
  { id: 'msg-3', project: 'Mobile App Development', sender: 'Michael Chen', senderType: 'Rudrants', message: 'The design review notes have been added to the shared project documents.', sentAt: '2026-12-20T09:00:00.000Z' },
];

export interface ClientMeetingRequest {
  id: string;
  project: string;
  topic: string;
  requestedAt: string;
  status: 'Requested' | 'Scheduled' | 'Completed';
  notes?: string;
}

export const clientMeetingRequestSeed: ClientMeetingRequest[] = [
  {
    id: 'MEET-2026-008',
    project: 'Cloud Migration Project',
    topic: 'UAT readiness review',
    requestedAt: '2027-01-08T15:00:00.000Z',
    status: 'Requested',
    notes: 'Review the UAT checklist and rollback plan.',
  },
];

export interface ClientChangeRequest {
  id: string;
  project: string;
  title: string;
  description: string;
  estimatedBudgetImpact: number | null;
  timelineImpact: string;
  status: 'Submitted' | 'Under Review' | 'Estimate Provided' | 'Approved' | 'Declined';
  createdAt: string;
}

export const clientChangeRequestSeed: ClientChangeRequest[] = [
  {
    id: 'CR-2026-002',
    project: 'Mobile App Development',
    title: 'Bulk customer import workflow',
    description: 'Add a validated CSV import flow for approved customer records with an error summary before submission.',
    estimatedBudgetImpact: 6800,
    timelineImpact: '2-4 weeks',
    status: 'Estimate Provided',
    createdAt: '2026-12-19T13:00:00.000Z',
  },
];
