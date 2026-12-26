import { apiRequest, setApiAccessToken } from '../api/apiClient';
import { apiConfig } from '../api/apiConfig';
import { apiEndpoints } from '../api/endpoints';
import { readCollection, readRecord, removeRecord, writeCollection, writeRecord } from '../api/mockStore';
import { apiFailure, ApiException, type ApiResponse } from '../api/apiTypes';

export type PortalId = 'client' | 'employee' | 'jobseeker' | 'investor' | 'hr' | 'company';
export type EmployeeRole = 'employee' | 'manager' | 'admin';
export type AuthRole = EmployeeRole | 'portal-user' | 'company-admin';

export interface AuthSession {
  portal: PortalId;
  userId: string;
  email: string;
  displayName?: string;
  role: AuthRole;
  accessToken: string;
  issuedAt: string;
}

interface DemoAccount {
  portal: PortalId;
  identifier: string;
  password: string;
  userId: string;
  email: string;
  role: AuthRole;
  displayName?: string;
}

export interface LoginInput {
  portal: PortalId;
  identifier: string;
  password: string;
}

export interface JobSeekerRegistrationInput {
  name: string;
  email: string;
  password: string;
}

const sessionKey = 'auth:session';
const demoAccounts: DemoAccount[] = [
  { portal: 'client', identifier: 'client@example.com', password: 'client123', userId: 'client-demo', email: 'client@example.com', role: 'portal-user' },
  { portal: 'employee', identifier: 'employee', password: 'emp123', userId: 'employee-demo', email: 'employee@rudrants.com', role: 'employee' },
  { portal: 'employee', identifier: 'manager', password: 'manager123', userId: 'manager-demo', email: 'manager@rudrants.com', role: 'manager' },
  { portal: 'employee', identifier: 'admin', password: 'admin123', userId: 'admin-demo', email: 'admin@rudrants.com', role: 'admin' },
  { portal: 'jobseeker', identifier: 'jobseeker@example.com', password: 'job123', userId: 'jobseeker-demo', email: 'jobseeker@example.com', role: 'portal-user' },
  { portal: 'investor', identifier: 'investor@example.com', password: 'invest123', userId: 'investor-demo', email: 'investor@example.com', role: 'portal-user' },
  { portal: 'hr', identifier: 'hr@rudrants.com', password: 'hr123', userId: 'hr-demo', email: 'hr@rudrants.com', role: 'portal-user' },
  { portal: 'company', identifier: 'admin@rudrants.com', password: 'admin123', userId: 'company-admin-demo', email: 'admin@rudrants.com', role: 'company-admin' },
];

function isAuthSession(value: unknown): value is AuthSession {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const session = value as Record<string, unknown>;
  const validPortal = ['client', 'employee', 'jobseeker', 'investor', 'hr', 'company'].includes(String(session.portal));
  const validRole = ['employee', 'manager', 'admin', 'portal-user', 'company-admin'].includes(String(session.role));
  const employeeRole = session.role === 'employee' || session.role === 'manager' || session.role === 'admin';
  const portalRoleMatches = session.portal === 'employee'
    ? employeeRole
    : session.portal === 'company'
      ? session.role === 'company-admin'
      : session.role === 'portal-user';

  return validPortal
    && validRole
    && portalRoleMatches
    && typeof session.userId === 'string'
    && session.userId.length > 0
    && typeof session.email === 'string'
    && session.email.length > 0
    && (session.displayName === undefined || typeof session.displayName === 'string')
    && typeof session.accessToken === 'string'
    && session.accessToken.length > 0
    && typeof session.issuedAt === 'string'
    && !Number.isNaN(Date.parse(session.issuedAt));
}

export async function login(input: LoginInput): Promise<ApiResponse<AuthSession>> {
  const response = await apiRequest<AuthSession>(apiEndpoints.auth.login, {
    method: 'POST',
    body: input,
    successMessage: 'Signed in to the demo portal.',
    mock: () => {
      const registeredAccounts = readCollection<DemoAccount>('auth:registered-accounts', []);
      const account = [...demoAccounts, ...registeredAccounts].find((candidate) =>
        candidate.portal === input.portal
        && candidate.identifier.toLowerCase() === input.identifier.trim().toLowerCase()
        && candidate.password === input.password,
      );
      if (!account) {
        throw new ApiException('Invalid credentials for this portal.', 'INVALID_CREDENTIALS');
      }

      return {
        portal: account.portal,
        userId: account.userId,
        email: account.email,
        ...(account.displayName ? { displayName: account.displayName } : {}),
        role: account.role,
        accessToken: `demo-${crypto.randomUUID()}`,
        issuedAt: new Date().toISOString(),
      };
    },
  });

  if (!response.success) {
    return response;
  }

  try {
    writeRecord(sessionKey, response.data);
    setApiAccessToken(response.data.accessToken);
    return response;
  } catch (error) {
    setApiAccessToken(null);
    return apiFailure(
      error instanceof Error ? error.message : 'Unable to save the demo session.',
      'SESSION_PERSISTENCE_FAILED',
    );
  }
}

export async function registerJobSeeker(input: JobSeekerRegistrationInput): Promise<ApiResponse<AuthSession>> {
  const response = await apiRequest<AuthSession>(apiEndpoints.auth.register, {
    method: 'POST',
    body: input,
    successMessage: 'Demo job seeker account created.',
    mock: () => {
      const name = input.name.trim();
      const email = input.email.trim().toLowerCase();
      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || input.password.length < 8) {
        throw new ApiException('Enter a name, valid email, and password with at least 8 characters.', 'VALIDATION_ERROR');
      }

      const registeredAccounts = readCollection<DemoAccount>('auth:registered-accounts', []);
      if ([...demoAccounts, ...registeredAccounts].some((account) => account.email.toLowerCase() === email)) {
        throw new ApiException('An account already exists for this email address.', 'ACCOUNT_EXISTS');
      }

      const account: DemoAccount = {
        portal: 'jobseeker',
        identifier: email,
        password: input.password,
        userId: `jobseeker-${crypto.randomUUID()}`,
        email,
        role: 'portal-user',
        displayName: name,
      };
      writeCollection('auth:registered-accounts', [account, ...registeredAccounts]);
      return {
        portal: account.portal,
        userId: account.userId,
        email: account.email,
        displayName: name,
        role: account.role,
        accessToken: `demo-${crypto.randomUUID()}`,
        issuedAt: new Date().toISOString(),
      };
    },
  });

  if (!response.success) return response;
  try {
    writeRecord(sessionKey, response.data);
    setApiAccessToken(response.data.accessToken);
    return response;
  } catch (error) {
    setApiAccessToken(null);
    return apiFailure(
      error instanceof Error ? error.message : 'Unable to save the demo session.',
      'SESSION_PERSISTENCE_FAILED',
    );
  }
}

export function getSession(): AuthSession | null {
  const storedSession = readRecord<unknown>(sessionKey);
  if (storedSession !== null && !isAuthSession(storedSession)) {
    throw new ApiException('The stored portal session is invalid. Sign in again to replace it.', 'INVALID_STORED_SESSION');
  }
  let session: AuthSession | null = storedSession === null ? null : storedSession;
  if (apiConfig.mode === 'http' && session?.accessToken.startsWith('demo-')) {
    removeRecord(sessionKey);
    session = null;
  }
  setApiAccessToken(session?.accessToken ?? null);
  return session;
}

export async function logout(portal: PortalId): Promise<ApiResponse<null>> {
  try {
    const session = getSession();
    if (session && session.portal !== portal) {
      return apiFailure('The active session belongs to another portal.', 'SESSION_MISMATCH');
    }

    const response = session
      ? await apiRequest<null>(apiEndpoints.auth.logout, { method: 'POST' })
      : { success: true as const, message: 'Signed out.', data: null };
    removeRecord(sessionKey);
    setApiAccessToken(null);
    if (!response.success) return response;
    return { success: true, message: 'Signed out.', data: null };
  } catch (error) {
    return apiFailure(
      error instanceof Error ? error.message : 'Unable to clear the demo session.',
      error instanceof ApiException ? error.code : 'SESSION_CLEAR_FAILED',
    );
  }
}
