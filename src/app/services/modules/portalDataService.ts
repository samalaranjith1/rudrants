import { apiRequest } from '../api/apiClient';
import { apiConfig } from '../api/apiConfig';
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
  return `/portal-data/${portal}/${encodeURIComponent(collection)}`;
}

export function listPortalRecords<T>(
  portal: PortalId,
  collection: string,
  seed: T[],
): Promise<ApiResponse<T[]>> {
  if (apiConfig.mode === 'http') {
    return apiRequest<T[]>(`${getEndpoint(portal, collection)}/initialize`, {
      method: 'POST',
      body: { records: seed },
      successMessage: 'Portal records loaded.',
    });
  }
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
    body: { records },
    successMessage: apiConfig.mode === 'http' ? 'Changes saved to the server.' : 'Demo changes saved in this browser.',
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
  if (apiConfig.mode === 'http') {
    return (async () => {
      const current = await apiRequest<T[]>(getEndpoint(portal, collection));
      if (!current.success) return current;
      return apiRequest<T[]>(getEndpoint(portal, collection), {
        method: 'PUT',
        body: { records: update(current.data) },
        successMessage: 'Changes saved to the server.',
      });
    })();
  }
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
  return apiRequest(`/portal-data/${portal}/records/${encodeURIComponent(recordKey)}`, {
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
  return apiRequest(`/portal-data/${portal}/records/${encodeURIComponent(recordKey)}`, {
    method: 'PUT',
    body: { value },
    successMessage: apiConfig.mode === 'http' ? 'Changes saved to the server.' : 'Demo changes saved in this browser.',
    mock: () => {
      const session = requirePortal(portal);
      writeCollection(getStorageKey(portal, session.userId, recordKey), [{ id: recordKey, value }]);
      return value;
    },
  });
}
