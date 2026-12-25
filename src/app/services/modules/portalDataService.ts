import { apiRequest } from '../api/apiClient';
import { ApiException, type ApiResponse } from '../api/apiTypes';
import { readCollection, updateCollection, writeCollection } from '../api/mockStore';
import { getSession, type PortalId } from './authService';

function requirePortal(portal: PortalId) {
  const session = getSession();
  if (!session || session.portal !== portal) {
    throw new ApiException('Sign in to the correct demo portal before continuing.', 'UNAUTHORIZED');
  }
  return session;
}

function getStorageKey(portal: PortalId, userId: string, collection: string) {
  return `portal:${portal}:${userId}:${collection}`;
}

function getEndpoint(portal: PortalId, collection: string) {
  const apiPortal = portal === 'jobseeker' ? 'job-seeker' : portal;
  return `/${apiPortal}/${collection}`;
}

export function listPortalRecords<T>(
  portal: PortalId,
  collection: string,
  seed: T[],
): Promise<ApiResponse<T[]>> {
  return apiRequest(getEndpoint(portal, collection), {
    mock: () => {
      const session = requirePortal(portal);
      return readCollection(getStorageKey(portal, session.userId, collection), seed);
    },
  });
}

export function savePortalRecords<T>(
  portal: PortalId,
  collection: string,
  records: T[],
): Promise<ApiResponse<T[]>> {
  return apiRequest(getEndpoint(portal, collection), {
    method: 'PUT',
    body: records,
    successMessage: 'Demo changes saved in this browser.',
    mock: () => {
      const session = requirePortal(portal);
      return writeCollection(getStorageKey(portal, session.userId, collection), records);
    },
  });
}

export function updatePortalRecords<T>(
  portal: PortalId,
  collection: string,
  seed: T[],
  update: (records: T[]) => T[],
): Promise<ApiResponse<T[]>> {
  return apiRequest(getEndpoint(portal, collection), {
    method: 'PATCH',
    body: { operation: 'update' },
    successMessage: 'Demo changes saved in this browser.',
    mock: () => {
      const session = requirePortal(portal);
      return updateCollection(getStorageKey(portal, session.userId, collection), seed, update);
    },
  });
}

export function getPortalRecord<T>(
  portal: PortalId,
  recordKey: string,
): Promise<ApiResponse<T | null>> {
  return apiRequest(getEndpoint(portal, recordKey), {
    mock: () => {
      const session = requirePortal(portal);
      return readCollection<{ id: string; value: T }>(
        getStorageKey(portal, session.userId, recordKey),
        [],
      )[0]?.value ?? null;
    },
  });
}

export function savePortalRecord<T>(
  portal: PortalId,
  recordKey: string,
  value: T,
): Promise<ApiResponse<T>> {
  return apiRequest(getEndpoint(portal, recordKey), {
    method: 'PUT',
    body: value,
    successMessage: 'Demo changes saved in this browser.',
    mock: () => {
      const session = requirePortal(portal);
      writeCollection(getStorageKey(portal, session.userId, recordKey), [{ id: recordKey, value }]);
      return value;
    },
  });
}
