import { apiRequest } from '../api/apiClient';
import { updateCollection } from '../api/mockStore';
import type { ApiResponse } from '../api/apiTypes';

export interface ClientInquiry {
  id: string;
  companyName: string;
  industry: string;
  companySize: string;
  website: string;
  contactName: string;
  email: string;
  phone: string;
  jobTitle: string;
  servicesInterested: string[];
  projectDescription: string;
  timeline: string;
  budget: string;
  currentChallenges: string;
  expectations: string;
  additionalNotes: string;
  status: 'New';
  submittedAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
  submittedAt: string;
}

export function submitClientInquiry(inquiry: Omit<ClientInquiry, 'id' | 'status' | 'submittedAt'>): Promise<ApiResponse<ClientInquiry>> {
  return apiRequest('/inquiries', {
    method: 'POST',
    body: inquiry,
    successMessage: 'Project inquiry saved in this browser.',
    mock: () => updateCollection<ClientInquiry>('public:client-inquiries', [], (current) => [
      {
        ...inquiry,
        id: crypto.randomUUID(),
        status: 'New',
        submittedAt: new Date().toISOString(),
      },
      ...current,
    ])[0],
  });
}

export function submitContactMessage(message: Omit<ContactMessage, 'id' | 'submittedAt'>): Promise<ApiResponse<ContactMessage>> {
  return apiRequest('/contact-messages', {
    method: 'POST',
    body: message,
    successMessage: 'Contact message saved in this browser.',
    mock: () => updateCollection<ContactMessage>('public:contact-messages', [], (current) => [
      { ...message, id: crypto.randomUUID(), submittedAt: new Date().toISOString() },
      ...current,
    ])[0],
  });
}
