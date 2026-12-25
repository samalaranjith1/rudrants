export type CompanyPortalModuleId =
  | 'crm'
  | 'sales'
  | 'projects'
  | 'employees'
  | 'recruitment'
  | 'finance'
  | 'contracts'
  | 'resources'
  | 'support'
  | 'vendors'
  | 'analytics'
  | 'marketing'
  | 'knowledge'
  | 'approvals'
  | 'organization'
  | 'notifications'
  | 'assistant'
  | 'integrations';

export interface CompanyModuleRecord {
  id: string;
  title: string;
  status: string;
  category: string;
  owner: string;
  description: string;
  createdAt: string;
  dueDate?: string;
  amount?: number;
  priority?: 'Low' | 'Medium' | 'High' | 'Critical';
  progress?: number;
  performance?: number;
  previousPerformance?: number;
  revenueCategory?: string;
  dashboardMonth?: string;
}

export interface CompanyPortalModuleDefinition {
  id: CompanyPortalModuleId;
  title: string;
  shortTitle: string;
  description: string;
  collection: string;
  statuses: string[];
  closedStatuses: string[];
  seed: CompanyModuleRecord[];
}

export const companyIllustrativeMetrics = {
  monthlyRevenue: 2450000,
  activeClients: 28,
  activeProjects: 16,
  employees: 42,
  salesPipeline: 12,
  outstanding: 420000,
  monthlyExpenses: 840000,
  netOperatingProfit: 1610000,
  newClients: 3,
  projectCompletionRate: 86,
  employeeUtilization: 78,
  pendingClientApprovals: 4,
  overdueDeliverables: 2,
  openSupportTickets: 7,
};

export interface CompanyDashboardPeriod {
  id: string;
  month: string;
  revenue: number;
  expenses: number;
  activeProjects: number;
  completionRate: number;
}

export const companyDashboardPeriodSeed: CompanyDashboardPeriod[] = [
  { id: 'dashboard-2026-09', month: '2026-09', revenue: 2120000, expenses: 760000, activeProjects: 14, completionRate: 72 },
  { id: 'dashboard-2026-10', month: '2026-10', revenue: 2230000, expenses: 790000, activeProjects: 15, completionRate: 77 },
  { id: 'dashboard-2026-11', month: '2026-11', revenue: 2350000, expenses: 815000, activeProjects: 15, completionRate: 82 },
  { id: 'dashboard-2026-12', month: '2026-12', revenue: 2450000, expenses: 840000, activeProjects: 16, completionRate: 86 },
];

export interface CompanySalesCategory {
  id: string;
  category: string;
  amount: number;
}

export const companySalesCategorySeed: CompanySalesCategory[] = [
  { id: 'category-services', category: 'Services', amount: 1550000 },
  { id: 'category-products', category: 'Products', amount: 550000 },
  { id: 'category-subscriptions', category: 'Subscriptions', amount: 350000 },
];

export const companyQuarterlyFinanceSeed = [
  { label: 'Q1', revenue: 59, expenses: 21 },
  { label: 'Q2', revenue: 67, expenses: 25 },
  { label: 'Q3', revenue: 73, expenses: 27 },
  { label: 'Q4', revenue: 70, expenses: 24.5 },
];

const record = (
  id: string,
  title: string,
  status: string,
  category: string,
  owner: string,
  description: string,
  createdAt: string,
  extra: Partial<Pick<CompanyModuleRecord, 'dueDate' | 'amount' | 'priority' | 'progress' | 'performance' | 'previousPerformance' | 'revenueCategory'>> = {},
): CompanyModuleRecord => ({
  id, title, status, category, owner, description, createdAt, ...extra,
});

export const companyPortalModules: CompanyPortalModuleDefinition[] = [
  {
    id: 'crm',
    title: 'CRM & Client Management',
    shortTitle: 'CRM & Clients',
    description: 'Manage sample client profiles, onboarding stages, relationship owners, and client follow-ups.',
    collection: 'workspace-clients',
    statuses: ['Prospect', 'Onboarding', 'Active', 'At Risk', 'Inactive'],
    closedStatuses: ['Inactive'],
    seed: [
      record('client-northstar', 'Northstar Health Group', 'Active', 'Healthcare', 'Maya Shah', 'Managed services account with cloud modernization and application support engagements.', '2026-11-18', { amount: 4800000 }),
      record('client-summit', 'Summit Financial Services', 'Onboarding', 'Financial Services', 'Arjun Mehta', 'New client onboarding; billing contacts and service scope are under review.', '2026-12-10', { amount: 2150000 }),
      record('client-evergreen', 'Evergreen Commerce', 'At Risk', 'Retail', 'Priya Nair', 'Quarterly relationship review requested after a delayed platform release.', '2026-12-15', { amount: 1750000, priority: 'High' }),
      record('client-bluepeak', 'BluePeak Logistics', 'Active', 'Logistics', 'Rohan Iyer', 'Active data platform engagement with a monthly operations review.', '2026-10-28', { amount: 3200000 }),
    ],
  },
  {
    id: 'sales',
    title: 'Sales & Lead Management',
    shortTitle: 'Sales & Leads',
    description: 'Track lead source, opportunity value, owner, and pipeline stage using sample records.',
    collection: 'workspace-sales',
    statuses: ['New', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'],
    closedStatuses: ['Won', 'Lost'],
    seed: [
      record('lead-aurora', 'Aurora Retail — AI support assistant', 'Qualified', 'Referral', 'Arjun Mehta', 'Discovery completed; client is evaluating a support knowledge assistant.', '2026-12-12', { amount: 1850000 }),
      record('lead-cascade', 'Cascade Manufacturing — ERP modernization', 'Proposal', 'Website enquiry', 'Maya Shah', 'Proposal prepared for phased ERP integration and reporting work.', '2026-12-14', { amount: 4200000, priority: 'High' }),
      record('lead-orbit', 'Orbit Mobility — mobile product team', 'Negotiation', 'Partner', 'Rohan Iyer', 'Scope and delivery team size are being discussed.', '2026-12-16', { amount: 2650000 }),
      record('lead-pine', 'Pinecone Education — learning portal', 'New', 'Event', 'Devika Rao', 'Inbound lead awaiting first qualification call.', '2026-12-21', { amount: 1250000 }),
    ],
  },
  {
    id: 'projects',
    title: 'Project & Delivery Management',
    shortTitle: 'Projects',
    description: 'Track delivery status, owners, milestones, budget signals, and project-level updates.',
    collection: 'workspace-projects',
    statuses: ['Planned', 'In Progress', 'Review', 'At Risk', 'Completed'],
    closedStatuses: ['Completed'],
    seed: [
      record('proj-cloud', 'Cloud Platform Modernization', 'In Progress', 'Cloud & DevOps', 'Maya Shah', 'Landing zone build and phased application migration.', '2026-09-10', { dueDate: '2027-02-20', amount: 8200000, progress: 78 }),
      record('proj-mobile', 'Customer Mobile Experience', 'Review', 'Application Development', 'Rohan Iyer', 'Release candidate is ready for business acceptance testing.', '2026-08-22', { dueDate: '2027-01-30', amount: 6350000, progress: 45 }),
      record('proj-data', 'Operations Analytics Platform', 'At Risk', 'Data & Analytics', 'Priya Nair', 'Data source approvals are delayed; next milestone requires stakeholder input.', '2026-07-14', { dueDate: '2027-01-18', amount: 4900000, priority: 'High', progress: 60 }),
      record('proj-qa', 'Quality Automation Program', 'Planned', 'Quality Engineering', 'Devika Rao', 'Automation roadmap and initial integration scope.', '2026-12-05', { dueDate: '2027-04-15', amount: 2800000, progress: 30 }),
    ],
  },
  {
    id: 'employees',
    title: 'Employee Management',
    shortTitle: 'Employees',
    description: 'Review illustrative employee records, departments, onboarding, and internal access requests.',
    collection: 'workspace-employees',
    statuses: ['Active', 'Onboarding', 'On Leave', 'Exit In Progress', 'Exited'],
    closedStatuses: ['Exited'],
    seed: [
      record('emp-ananya', 'Ananya Rao', 'Active', 'Engineering · Senior Developer', 'Engineering Manager', 'Platform team member; skills include React, TypeScript, and AWS.', '2023-08-14', { performance: 92, previousPerformance: 90 }),
      record('emp-kabir', 'Kabir Menon', 'Active', 'Finance · Finance Analyst', 'Finance Lead', 'Supports monthly close and project profitability analysis.', '2024-02-05', { performance: 88, previousPerformance: 91 }),
      record('emp-sana', 'Sana Kulkarni', 'Onboarding', 'People · Talent Partner', 'HR Manager', 'Joining checklist and policy acknowledgement are in progress.', '2026-12-18', { performance: 74, previousPerformance: 70 }),
      record('emp-vikram', 'Vikram Desai', 'On Leave', 'Delivery · Project Manager', 'Operations Manager', 'Planned leave recorded in the sample workforce schedule.', '2022-05-23', { performance: 65, previousPerformance: 69 }),
    ],
  },
  {
    id: 'recruitment',
    title: 'Recruitment & HR Management',
    shortTitle: 'Recruitment & HR',
    description: 'Manage sample requisitions and candidates; existing HR and job-seeker portals remain separate demo roles.',
    collection: 'workspace-recruitment',
    statuses: ['Applied', 'Screening', 'Interview', 'Offer', 'Hired', 'Rejected'],
    closedStatuses: ['Hired', 'Rejected'],
    seed: [
      record('cand-riya', 'Riya Sharma · Senior React Engineer', 'Interview', 'Engineering requisition', 'Neha Kapoor', 'Technical panel feedback is due after the second interview.', '2026-12-12', { dueDate: '2027-01-06' }),
      record('cand-omar', 'Omar Khan · Data Engineer', 'Screening', 'Data requisition', 'Sana Kulkarni', 'Resume review and recruiter screen are in progress.', '2026-12-16'),
      record('cand-meera', 'Meera Joshi · QA Automation Lead', 'Offer', 'Quality requisition', 'Neha Kapoor', 'Offer approval is pending in the illustrative hiring pipeline.', '2026-12-09', { priority: 'High' }),
      record('req-platform', 'Platform Engineering · 2 openings', 'Applied', 'Job requisition', 'Engineering Director', 'Approved hiring request for platform reliability engineers.', '2026-12-01', { dueDate: '2027-02-01' }),
    ],
  },
  {
    id: 'finance',
    title: 'Finance & Accounting',
    shortTitle: 'Finance',
    description: 'Review sample revenue, expense, receivable, and payment records. No real payment or tax filing occurs.',
    collection: 'workspace-finance',
    statuses: ['Upcoming', 'Pending Approval', 'Paid', 'Overdue', 'Reconciled'],
    closedStatuses: ['Paid', 'Reconciled'],
    seed: [
      record('fin-rev-01', 'Northstar Health · Monthly services', 'Reconciled', 'Revenue', 'Finance Operations', 'December managed services invoice received and reconciled.', '2026-12-03', { amount: 1250000 }),
      record('fin-exp-04', 'Cloud infrastructure · November', 'Paid', 'Expense', 'Cloud Operations', 'Illustrative cloud platform and observability expense.', '2026-12-05', { amount: 386000 }),
      record('fin-inv-08', 'Summit Financial · Milestone 2', 'Overdue', 'Receivable', 'Accounts Receivable', 'Client invoice awaiting payment status confirmation.', '2026-11-28', { dueDate: '2026-12-15', amount: 420000, priority: 'High' }),
      record('fin-pay-12', 'Contractor services · December', 'Pending Approval', 'Payable', 'Finance Lead', 'Vendor payout awaiting internal approval.', '2026-12-19', { dueDate: '2026-12-30', amount: 185000 }),
      record('fin-pay-13', 'Nimbus Cloud · January hosting', 'Upcoming', 'Payable', 'Cloud Operations', 'Upcoming sample vendor payment; no transfer is scheduled.', '2026-12-22', { dueDate: '2027-01-05', amount: 210000 }),
      record('fin-pay-14', 'December support retainer', 'Upcoming', 'Receivable', 'Accounts Receivable', 'Upcoming sample customer payment; no invoice is sent from this demo.', '2026-12-22', { dueDate: '2027-01-08', amount: 315000 }),
    ],
  },
  {
    id: 'contracts',
    title: 'Contracts & Agreements',
    shortTitle: 'Contracts',
    description: 'Track client, vendor, and internal agreement metadata, owners, and renewal dates.',
    collection: 'workspace-contracts',
    statuses: ['Draft', 'Review', 'Active', 'Renewal Due', 'Expired'],
    closedStatuses: ['Expired'],
    seed: [
      record('contract-sow-024', 'Northstar Health · Cloud SOW', 'Active', 'Statement of Work', 'Legal Operations', 'Version 2.1; scope and acceptance terms are recorded for demo review.', '2026-10-01', { dueDate: '2027-03-31', amount: 4800000 }),
      record('contract-vendor-011', 'Nimbus Cloud · Enterprise terms', 'Renewal Due', 'Vendor Agreement', 'Procurement', 'Renewal discussion should begin before the end of January.', '2026-01-25', { dueDate: '2027-01-31', priority: 'High' }),
      record('contract-nda-042', 'Candidate NDA · Standard', 'Review', 'Non-disclosure Agreement', 'People Operations', 'Template review is pending internal legal acknowledgement.', '2026-12-20'),
    ],
  },
  {
    id: 'resources',
    title: 'Resource & Capacity Management',
    shortTitle: 'Resources',
    description: 'Review sample allocations, skills, capacity status, and potential assignment conflicts.',
    collection: 'workspace-resources',
    statuses: ['Available', 'Allocated', 'Overbooked', 'Bench'],
    closedStatuses: ['Available', 'Bench'],
    seed: [
      record('res-001', 'Ananya Rao · React / TypeScript', 'Allocated', 'Engineering', 'Customer Mobile Experience', 'Allocation: 80% through the current sprint.', '2026-12-01', { dueDate: '2027-01-15' }),
      record('res-002', 'Rohit Pillai · AWS / Kubernetes', 'Overbooked', 'Cloud Engineering', 'Cloud Platform Modernization', 'Two active assignments overlap during the migration cutover.', '2026-12-02', { priority: 'High' }),
      record('res-003', 'Ishita Sen · Data / SQL', 'Available', 'Data Engineering', 'Resource Management', 'Available for a new assignment from the next planning cycle.', '2026-12-10'),
      record('res-004', 'Arjun Bose · QA Automation', 'Bench', 'Quality Engineering', 'Resource Management', 'Unassigned capacity; automation skills verified in demo profile.', '2026-12-08'),
    ],
  },
  {
    id: 'support',
    title: 'Support & Service Management',
    shortTitle: 'Support',
    description: 'Manage internal and client support records, priority, ownership, and escalation status.',
    collection: 'workspace-support',
    statuses: ['Open', 'In Progress', 'Escalated', 'Resolved'],
    closedStatuses: ['Resolved'],
    seed: [
      record('sup-1008', 'Client portal export issue', 'In Progress', 'Client Support', 'Service Desk', 'CSV export includes a column heading mismatch on a sample report.', '2026-12-18', { priority: 'Medium' }),
      record('sup-1011', 'VPN access · Finance team', 'Open', 'Internal IT', 'IT Service Desk', 'Two finance users need access restored before month-end close.', '2026-12-22', { priority: 'High' }),
      record('sup-0997', 'Mobile app performance alert', 'Escalated', 'Application Support', 'Platform Operations', 'Investigation requires coordinated review across API and client logs.', '2026-12-17', { priority: 'Critical' }),
      record('sup-0989', 'Meeting room display setup', 'Resolved', 'Facilities', 'Workplace Services', 'Conference room equipment reconfigured and verified.', '2026-12-14'),
    ],
  },
  {
    id: 'vendors',
    title: 'Vendor & Procurement Management',
    shortTitle: 'Vendors',
    description: 'Track illustrative vendor onboarding, purchase requests, approvals, and payment status.',
    collection: 'workspace-vendors',
    statuses: ['Intake', 'Review', 'Approved', 'Purchase Pending', 'Paid', 'Inactive'],
    closedStatuses: ['Paid', 'Inactive'],
    seed: [
      record('vendor-nimbus', 'Nimbus Cloud Services', 'Approved', 'Cloud Infrastructure', 'Procurement', 'Approved supplier for cloud hosting and platform support.', '2026-07-01'),
      record('vendor-pixel', 'PixelCraft Design Studio', 'Review', 'Design Services', 'Marketing Operations', 'Supplier onboarding documents are under review.', '2026-12-13', { amount: 245000 }),
      record('purchase-007', 'Security testing tools · annual', 'Purchase Pending', 'Purchase Request', 'Security Lead', 'Annual tooling renewal awaits procurement approval.', '2026-12-20', { dueDate: '2027-01-10', amount: 175000 }),
    ],
  },
  {
    id: 'analytics',
    title: 'Business Intelligence & Reports',
    shortTitle: 'Reports',
    description: 'Review sample management reports and export current dashboard indicators as CSV.',
    collection: 'workspace-reports',
    statuses: ['Ready', 'Generating', 'Archived'],
    closedStatuses: ['Archived'],
    seed: [
      record('report-revenue-dec', 'Monthly revenue and receivables', 'Ready', 'Finance', 'Finance Operations', 'December illustrative revenue, expense, and receivable summary.', '2026-12-20'),
      record('report-delivery-q4', 'Q4 delivery health summary', 'Ready', 'Projects', 'PMO', 'Project progress and risk review prepared for management.', '2026-12-19'),
      record('report-hiring', 'Recruitment funnel overview', 'Generating', 'People', 'Talent Operations', 'Candidate stage and time-to-fill sample report.', '2026-12-22'),
    ],
  },
  {
    id: 'marketing',
    title: 'Marketing & Business Development',
    shortTitle: 'Marketing',
    description: 'Manage sample campaigns, website enquiries, event follow-ups, and referral activities.',
    collection: 'workspace-marketing',
    statuses: ['Draft', 'Scheduled', 'Active', 'Completed', 'Paused'],
    closedStatuses: ['Completed', 'Paused'],
    seed: [
      record('camp-cloud', 'Cloud modernization webinar', 'Active', 'Campaign', 'Growth Marketing', 'Webinar follow-up campaign for enterprise cloud operations leaders.', '2026-12-02', { dueDate: '2027-01-20' }),
      record('camp-tech', 'Technology partner referrals', 'Scheduled', 'Partnership', 'Business Development', 'Co-marketing and referral enablement materials are scheduled for review.', '2026-12-12', { dueDate: '2027-01-12' }),
      record('camp-site', 'Website enquiry follow-up', 'Draft', 'Website Enquiry', 'Sales Operations', 'Standard follow-up sequence for qualified service enquiries.', '2026-12-21'),
    ],
  },
  {
    id: 'knowledge',
    title: 'Knowledge & Document Management',
    shortTitle: 'Knowledge',
    description: 'Organize company procedures, project references, and internal knowledge records.',
    collection: 'workspace-knowledge',
    statuses: ['Draft', 'Needs Review', 'Published', 'Archived'],
    closedStatuses: ['Published', 'Archived'],
    seed: [
      record('kb-001', 'Incident response runbook', 'Published', 'Standard Operating Procedure', 'Platform Operations', 'Internal steps for triage, escalation, communication, and incident closure.', '2026-10-04'),
      record('kb-014', 'Expense submission policy', 'Published', 'Company Policy', 'Finance Operations', 'Expense categories, receipt requirements, and approval responsibilities.', '2026-09-16'),
      record('kb-020', 'Cloud migration checklist', 'Needs Review', 'Project Documentation', 'Cloud Delivery', 'Pre-cutover and rollback checks for migration workstreams.', '2026-12-11'),
      record('kb-022', 'Employee onboarding guide', 'Draft', 'People Operations', 'People Operations', 'Starter checklist for account access, policies, and team introductions.', '2026-12-20'),
    ],
  },
  {
    id: 'approvals',
    title: 'Workflow & Approval Management',
    shortTitle: 'Approvals',
    description: 'Review sample finance, procurement, contract, and project approval items.',
    collection: 'workspace-approvals',
    statuses: ['Pending', 'Approved', 'Rejected', 'Escalated'],
    closedStatuses: ['Approved', 'Rejected'],
    seed: [
      record('approval-proj-08', 'Cloud cutover readiness', 'Pending', 'Project Approval', 'Delivery Director', 'Review the migration checklist and business owner sign-off.', '2026-12-21', { dueDate: '2027-01-05', priority: 'High' }),
      record('approval-po-07', 'Security testing tools purchase', 'Pending', 'Purchase Approval', 'Finance Controller', 'Annual tool purchase request requires budget confirmation.', '2026-12-20', { amount: 175000 }),
      record('approval-contract-11', 'Nimbus Cloud renewal', 'Escalated', 'Contract Approval', 'Legal Operations', 'Supplier renewal terms need executive review before expiry.', '2026-12-18', { dueDate: '2027-01-15', priority: 'High' }),
      record('approval-exp-18', 'Travel expense · Pune workshop', 'Approved', 'Expense Approval', 'Department Manager', 'Illustrative expense claim approved in the workflow demo.', '2026-12-16', { amount: 18500 }),
    ],
  },
  {
    id: 'organization',
    title: 'Organization & Access Management',
    shortTitle: 'Organization',
    description: 'Review sample departments, teams, user access, and demo security policies.',
    collection: 'workspace-organization',
    statuses: ['Active', 'Invited', 'Disabled', 'Review Required'],
    closedStatuses: ['Disabled'],
    seed: [
      record('org-dept-eng', 'Engineering', 'Active', 'Department', 'Anil Kumar', 'Product engineering, cloud, data, and quality teams.', '2026-01-01'),
      record('org-team-fin', 'Finance Operations', 'Active', 'Team', 'Kabir Menon', 'Monthly close, receivables, payables, and reporting team.', '2026-01-01'),
      record('org-user-demo', 'Demo Finance Viewer', 'Invited', 'Portal User', 'Company Administrator', 'Sample finance-viewer access request; no invitation email has been sent.', '2026-12-19'),
      record('org-policy-mfa', 'MFA policy review', 'Review Required', 'Security Policy', 'Security Administrator', 'Demo policy review only; production identity controls are not configured.', '2026-12-20'),
    ],
  },
  {
    id: 'notifications',
    title: 'Notifications & Activity Center',
    shortTitle: 'Activity',
    description: 'Review sample company alerts and mark items read in the browser demo.',
    collection: 'workspace-notifications',
    statuses: ['Unread', 'Read'],
    closedStatuses: ['Read'],
    seed: [
      record('notice-01', 'Project approval due', 'Unread', 'Project Alert', 'PMO', 'Cloud cutover readiness is waiting for management review.', '2026-12-22', { dueDate: '2027-01-05', priority: 'High' }),
      record('notice-02', 'Invoice past due', 'Unread', 'Finance Alert', 'Finance Operations', 'Summit Financial milestone invoice is marked overdue in sample data.', '2026-12-21', { amount: 420000, priority: 'High' }),
      record('notice-03', 'New candidate interview scheduled', 'Read', 'HR Notification', 'Talent Operations', 'Technical panel interview for Senior React Engineer.', '2026-12-20'),
      record('notice-04', 'Knowledge article needs review', 'Unread', 'Knowledge', 'Platform Operations', 'Cloud migration checklist review is due before cutover.', '2026-12-19'),
    ],
  },
  {
    id: 'assistant',
    title: 'AI Business Assistant',
    shortTitle: 'Business Assistant',
    description: 'Ask for a rule-based summary of the illustrative dashboard and module records.',
    collection: '',
    statuses: [],
    closedStatuses: [],
    seed: [],
  },
  {
    id: 'integrations',
    title: 'Integrations & System Settings',
    shortTitle: 'Integrations',
    description: 'Track integration setup requests. No external system or API connection is established by this demo.',
    collection: 'workspace-integrations',
    statuses: ['Not Connected', 'Setup Requested', 'Planned'],
    closedStatuses: ['Planned'],
    seed: [
      record('int-github', 'GitHub / GitLab', 'Not Connected', 'Source Control', 'Engineering Systems', 'Connect repository activity only after credentials and backend authorization are configured.', '2026-12-01'),
      record('int-jira', 'Jira project tracking', 'Not Connected', 'Project Management', 'PMO', 'Project synchronization requires an approved API integration.', '2026-12-01'),
      record('int-teams', 'Microsoft Teams / Slack', 'Planned', 'Communication', 'IT Administration', 'Message and notification integration is not configured in this frontend demo.', '2026-12-01'),
      record('int-accounting', 'Accounting system', 'Not Connected', 'Finance', 'Finance Operations', 'Financial synchronization needs a backend connector and finance approval.', '2026-12-01'),
    ],
  },
];
