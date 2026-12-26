import type { ReactNode } from 'react';
import { apiConfig } from '../../services/api/apiConfig';

interface PortalAccessNoticeProps {
  portal: string;
  children: ReactNode;
}

export function PortalAccessNotice({ portal, children }: PortalAccessNoticeProps) {
  if (apiConfig.mode === 'mock') return children;

  return (
    <div className="mt-6 rounded-xl border border-white/20 bg-white/10 p-4 text-sm text-white/85">
      Sign in with an authorized {portal} account provisioned for this backend. Job seekers can create an account using the registration link.
    </div>
  );
}
