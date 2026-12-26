import { useState } from 'react';
import { RefreshCcw } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { resetDemoEnvironment } from '../../services/modules/demoResetService';
import { apiConfig } from '../../services/api/apiConfig';

export function DemoResetButton({ className }: { className?: string } = {}) {
  const [open, setOpen] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  if (apiConfig.mode === 'http') return null;

  const handleReset = async () => {
    setIsResetting(true);
    try {
      await resetDemoEnvironment();
      toast.success('Browser demo data reset. Reloading the application.');
      window.setTimeout(() => window.location.reload(), 500);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to reset browser demo data.');
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <>
      <Button variant="outline" size="sm" onClick={() => setOpen(true)} className={className}>
        <RefreshCcw className="mr-2 h-4 w-4" />
        Reset demo
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reset browser demo data?</DialogTitle>
            <DialogDescription>
              This permanently removes saved demo accounts, portal changes, inquiries, and uploaded files from this browser. Seed data will be restored as you revisit each portal.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setOpen(false)} disabled={isResetting}>Cancel</Button>
            <Button variant="destructive" onClick={handleReset} disabled={isResetting}>
              {isResetting ? 'Resetting…' : 'Reset demo data'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
