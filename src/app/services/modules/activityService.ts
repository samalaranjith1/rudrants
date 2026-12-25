import { apiRequest } from '../api/apiClient';
import { apiEndpoints } from '../api/endpoints';
import { readCollection, writeCollection } from '../api/mockStore';
import { ApiException, type ApiResponse } from '../api/apiTypes';
import { getSession, type PortalId } from './authService';

export interface PortalActivity {
  id: string;
  portal: PortalId;
  action: string;
  createdAt: string;
}

function activityKey(portal: PortalId, userId: string) {
  return `portal:${portal}:${userId}:activity`;
}

export function listPortalActivity(): Promise<ApiResponse<PortalActivity[]>> {
  return apiRequest(apiEndpoints.portalActivity, {
    mock: () => {
      const session = getSession();
      if (!session) throw new ApiException('Sign in before viewing portal activity.', 'UNAUTHORIZED');
      return readCollection<PortalActivity>(activityKey(session.portal, session.userId), []);
    },
  });
}

export function recordPortalActivity(action: string): Promise<ApiResponse<PortalActivity>> {
  return apiRequest(apiEndpoints.portalActivity, {
    method: 'POST',
    body: { action },
    successMessage: 'Activity saved in this browser.',
    mock: () => {
      const session = getSession();
      if (!session) throw new ApiException('Sign in before recording portal activity.', 'UNAUTHORIZED');
      const key = activityKey(session.portal, session.userId);
      const activity: PortalActivity = {
        id: crypto.randomUUID(),
        portal: session.portal,
        action: action.trim(),
        createdAt: new Date().toISOString(),
      };
      if (!activity.action) throw new ApiException('Activity description is required.', 'VALIDATION_ERROR');
      writeCollection(key, [activity, ...readCollection(key, [])].slice(0, 100));
      return activity;
    },
  });
}
