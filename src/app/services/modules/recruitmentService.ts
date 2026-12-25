import { apiRequest } from '../api/apiClient';
import { apiEndpoints } from '../api/endpoints';
import { readCollection, updateCollection } from '../api/mockStore';
import { ApiException, type ApiResponse } from '../api/apiTypes';
import { getSession } from './authService';

export type ApplicationStatus =
  | 'Submitted'
  | 'Under Review'
  | 'Shortlisted'
  | 'Interview Scheduled'
  | 'Offer'
  | 'Rejected';

export interface JobApplication {
  id: string;
  userId: string;
  candidateName: string;
  email: string;
  jobTitle: string;
  company: string;
  status: ApplicationStatus;
  appliedAt: string;
  interviewAt?: string;
}

export interface JobApplicationInput {
  jobTitle: string;
  company: string;
}

const applicationsKey = 'recruitment:applications';
const statusTransitions: Record<ApplicationStatus, ApplicationStatus[]> = {
  Submitted: ['Under Review', 'Shortlisted', 'Interview Scheduled', 'Rejected'],
  'Under Review': ['Shortlisted', 'Interview Scheduled', 'Rejected'],
  Shortlisted: ['Interview Scheduled', 'Offer', 'Rejected'],
  'Interview Scheduled': ['Offer', 'Rejected'],
  Offer: [],
  Rejected: [],
};

function requirePortal(portal: 'jobseeker' | 'hr') {
  const session = getSession();
  if (!session || session.portal !== portal) {
    throw new ApiException('Sign in to the correct demo portal before continuing.', 'UNAUTHORIZED');
  }
  return session;
}

function readApplications() {
  return readCollection<JobApplication>(applicationsKey, []);
}

export function listMyApplications(): Promise<ApiResponse<JobApplication[]>> {
  return apiRequest(apiEndpoints.jobSeeker.applications, {
    mock: () => {
      const session = requirePortal('jobseeker');
      return readApplications().filter((application) => application.userId === session.userId);
    },
  });
}

export function submitApplication(input: JobApplicationInput): Promise<ApiResponse<JobApplication>> {
  return apiRequest(apiEndpoints.jobSeeker.applications, {
    method: 'POST',
    body: input,
    successMessage: 'Demo application submitted.',
    mock: () => {
      const session = requirePortal('jobseeker');
      const jobTitle = input.jobTitle.trim();
      const company = input.company.trim();
      if (!jobTitle || !company) {
        throw new ApiException('A job title and company are required.', 'VALIDATION_ERROR');
      }

      const applications = readApplications();
      if (applications.some((application) =>
        application.userId === session.userId
        && application.jobTitle === jobTitle
        && application.company === company,
      )) {
        throw new ApiException('You have already applied to this sample job.', 'DUPLICATE_APPLICATION');
      }

      const application: JobApplication = {
        id: crypto.randomUUID(),
        userId: session.userId,
        candidateName: session.email.split('@')[0],
        email: session.email,
        jobTitle,
        company,
        status: 'Submitted',
        appliedAt: new Date().toISOString(),
      };
      return updateCollection<JobApplication>(applicationsKey, [], (current) => [...current, application]).slice(-1)[0];
    },
  });
}

export function listApplicationsForHR(): Promise<ApiResponse<JobApplication[]>> {
  return apiRequest(apiEndpoints.hr.candidates, {
    mock: () => {
      requirePortal('hr');
      return readApplications().sort((first, second) => second.appliedAt.localeCompare(first.appliedAt));
    },
  });
}

export function updateApplicationStatus(
  applicationId: string,
  status: ApplicationStatus,
  interviewAt?: string,
): Promise<ApiResponse<JobApplication>> {
  return apiRequest(`${apiEndpoints.hr.candidates}/${encodeURIComponent(applicationId)}`, {
    method: 'PATCH',
    body: { status, ...(interviewAt ? { interviewAt } : {}) },
    successMessage: 'Demo candidate record updated.',
    mock: () => {
      requirePortal('hr');
      let updated: JobApplication | undefined;
      const applications = updateCollection<JobApplication>(applicationsKey, [], (current) =>
        current.map((application) => {
          if (application.id !== applicationId) {
            return application;
          }
          if (application.status !== status && !statusTransitions[application.status].includes(status)) {
            throw new ApiException(`Cannot move an application from ${application.status} to ${status}.`, 'INVALID_STATUS_TRANSITION');
          }
          updated = { ...application, status, ...(interviewAt ? { interviewAt } : {}) };
          return updated;
        }),
      );
      if (!updated) {
        throw new ApiException('The demo application could not be found.', 'APPLICATION_NOT_FOUND');
      }
      return applications.find((application) => application.id === applicationId) ?? updated;
    },
  });
}
