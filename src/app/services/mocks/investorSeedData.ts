export interface InvestorOpportunity {
  id: string;
  company: string;
  sector: string;
  stage: string;
  indicativeRange: string;
  summary: string;
}

export interface InvestorInterest {
  id: string;
  opportunityId: string;
  company: string;
  status: 'Interest registered';
  submittedAt: string;
}

export interface InvestorMeetingRequest {
  id: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
  status: 'Request saved';
  submittedAt: string;
}

export const investorOpportunitySeed: InvestorOpportunity[] = [
  { id: 'opp-ai-workflows', company: 'Applied AI Workflows', sector: 'Enterprise AI', stage: 'Growth', indicativeRange: '$250K–$1M', summary: 'Workflow automation products for regulated enterprise teams.' },
  { id: 'opp-cloud-platform', company: 'Cloud Platform Group', sector: 'Cloud Infrastructure', stage: 'Series A', indicativeRange: '$100K–$500K', summary: 'Cost-aware cloud operations and observability platform.' },
  { id: 'opp-health-data', company: 'Connected Health Data', sector: 'Healthcare Technology', stage: 'Seed', indicativeRange: '$50K–$250K', summary: 'Interoperability tools for healthcare data and clinical operations.' },
];

export const investorInterestSeed: InvestorInterest[] = [];
export const investorMeetingRequestSeed: InvestorMeetingRequest[] = [];
