import { Bell, Check, CheckCheck } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { usePortalCollection } from '../../hooks/usePortalCollection';
import type { PortalId } from '../../services/modules/authService';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';

interface PortalNotification {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
}

interface DemoNotificationCenterProps {
  portal: PortalId;
  className?: string;
}

const demoNotifications: PortalNotification[] = [
  {
    id: 'notice-demo-1',
    title: 'Welcome to your Rudrants portal',
    message: 'Explore your dashboard and try the available sample workflows.',
    createdAt: '2026-12-26T08:00:00.000Z',
    read: false,
  },
  {
    id: 'notice-demo-2',
    title: 'Demo data is browser-local',
    message: 'Changes are saved in this browser only and are not sent to Rudrants.',
    createdAt: '2026-12-26T07:30:00.000Z',
    read: false,
  },
  {
    id: 'notice-demo-3',
    title: 'Reset your demo when finished',
    message: 'Use Reset demo to clear locally saved demo records and uploaded files.',
    createdAt: '2026-12-26T07:00:00.000Z',
    read: false,
  },
];

export function DemoNotificationCenter({ portal, className }: DemoNotificationCenterProps) {
  const { records, updateRecords, isLoading } = usePortalCollection<PortalNotification>(
    portal,
    'notifications',
    demoNotifications,
  );
  const unreadCount = records.filter((notification) => !notification.read).length;

  const markRead = async (id?: string) => {
    try {
      const saved = await updateRecords((current) => current.map((notification) => (
        id === undefined || notification.id === id
          ? { ...notification, read: true }
          : notification
      )));
      if (saved) toast.success(id ? 'Notification marked as read.' : 'All notifications marked as read.');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to update notifications.');
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Notifications, ${unreadCount} unread`}
          className={`relative text-slate-700 hover:bg-slate-100 ${className ?? ''}`}
        >
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs text-white">
              {unreadCount}
            </span>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Notifications</DialogTitle>
          <DialogDescription>Demo notifications are saved in this browser. No email or push notification is sent.</DialogDescription>
        </DialogHeader>
        <div className="max-h-[55vh] space-y-3 overflow-y-auto">
          {isLoading ? (
            <p className="text-sm text-gray-600">Loading notifications…</p>
          ) : records.length === 0 ? (
            <p className="rounded-lg border border-dashed p-6 text-center text-sm text-gray-600">You&apos;re all caught up.</p>
          ) : records.map((notification) => (
            <div key={notification.id} className={`rounded-lg border p-4 ${notification.read ? 'bg-white' : 'bg-blue-50/70'}`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium text-gray-900">{notification.title}</p>
                  <p className="mt-1 text-sm text-gray-600">{notification.message}</p>
                  <p className="mt-2 text-xs text-gray-500">{new Date(notification.createdAt).toLocaleString()}</p>
                </div>
                {!notification.read && (
                  <Button
                    variant="outline"
                    size="sm"
                    aria-label={`Mark ${notification.title} as read`}
                    onClick={() => void markRead(notification.id)}
                  >
                    <Check className="mr-1 h-4 w-4" />
                    Read
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" onClick={() => void markRead()}>
            <CheckCheck className="mr-2 h-4 w-4" />
            Mark all as read
          </Button>
        )}
      </DialogContent>
    </Dialog>
  );
}
