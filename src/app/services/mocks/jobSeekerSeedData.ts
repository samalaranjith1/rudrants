export interface JobSeekerProfile {
  id: string;
  name: string;
  headline: string;
  location: string;
  experience: string[];
  education: string[];
  certifications: string[];
}

export const jobSeekerProfileSeed: JobSeekerProfile[] = [{
  id: 'profile',
  name: 'Alex Morgan',
  headline: 'Senior Frontend Engineer',
  location: 'San Francisco, CA',
  experience: ['Frontend Engineer · Product engineering · 2021–Present'],
  education: ['B.S. Computer Science · Pacific State University'],
  certifications: ['AWS Certified Developer – Associate'],
}];
