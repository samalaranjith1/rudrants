export interface CompanyCalendarEvent {
  id: string;
  title: string;
  date: string;
  time: string;
}

export interface CompanyServiceRequest {
  id: string;
  title: string;
  category: string;
  priority: 'Low' | 'Medium' | 'High';
  description: string;
  status: 'Submitted' | 'Under Review' | 'Scheduled' | 'Completed';
  createdAt: string;
}

export const companyCalendarSeed: CompanyCalendarEvent[] = [
  { id: 'event-all-hands', title: 'Monthly all-hands meeting', date: '2027-01-08', time: '10:00' },
  { id: 'event-planning', title: 'Q1 planning review', date: '2027-01-14', time: '14:00' },
  { id: 'event-investor', title: 'Investor relations call', date: '2027-01-21', time: '11:30' },
];

export const companyServiceRequestSeed: CompanyServiceRequest[] = [
  {
    id: 'CSR-1001',
    title: 'Cloud cost optimization review',
    category: 'Cloud & DevOps',
    priority: 'Medium',
    description: 'Review our current cloud usage and identify opportunities to reduce monthly infrastructure costs.',
    status: 'Under Review',
    createdAt: '2027-01-03T10:00:00.000Z',
  },
];
