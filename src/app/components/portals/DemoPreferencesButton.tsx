import { useEffect, useState, type ReactNode } from 'react';
import { Settings } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { usePortalCollection } from '../../hooks/usePortalCollection';
import type { PortalId } from '../../services/modules/authService';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';

interface PortalPreferences {
  id: 'preferences';
  weeklySummary: boolean;
  workflowUpdates: boolean;
  productAnnouncements: boolean;
}

interface DemoPreferencesButtonProps {
  portal: PortalId;
  trigger?: ReactNode;
}

const defaultPreferences: PortalPreferences[] = [{
  id: 'preferences',
  weeklySummary: true,
  workflowUpdates: true,
  productAnnouncements: false,
}];

export function DemoPreferencesButton({ portal, trigger }: DemoPreferencesButtonProps) {
  const { records, updateRecords, isLoading } = usePortalCollection<PortalPreferences>(
    portal,
    'preferences',
    defaultPreferences,
  );
  const [draft, setDraft] = useState(defaultPreferences[0]);

  useEffect(() => {
    if (!isLoading && records[0]) setDraft(records[0]);
  }, [isLoading, records]);

  const savePreferences = async () => {
    try {
      const saved = await updateRecords(() => [draft]);
      if (saved) toast.success('Preferences saved in this browser.');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to save preferences.');
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button variant="ghost" size="icon" aria-label="Portal settings">
            <Settings className="h-5 w-5" />
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Portal preferences</DialogTitle>
          <DialogDescription>These demonstration preferences are stored only in this browser. No emails or push notifications are sent.</DialogDescription>
        </DialogHeader>
        <fieldset className="space-y-4" disabled={isLoading}>
          <legend className="sr-only">Notification preferences</legend>
          {([
            ['weeklySummary', 'Weekly summary'],
            ['workflowUpdates', 'Updates to my workflows'],
            ['productAnnouncements', 'Product announcements'],
          ] as const).map(([key, label]) => (
            <label key={key} className="flex items-start gap-3 rounded-lg border p-3">
              <input
                type="checkbox"
                checked={draft[key]}
                onChange={(event) => setDraft((current) => ({ ...current, [key]: event.target.checked }))}
                className="mt-1 h-4 w-4 accent-blue-600"
              />
              <span>
                <span className="block font-medium text-gray-900">{label}</span>
                <span className="block text-sm text-gray-600">Preference is saved locally for this demo account.</span>
              </span>
            </label>
          ))}
        </fieldset>
        <Button onClick={() => void savePreferences()} disabled={isLoading}>Save preferences</Button>
      </DialogContent>
    </Dialog>
  );
}
