import { toast } from 'sonner@2.0.3';

export function notifyDemoAction(action: string) {
  toast.info(`${action} is not connected in this demo. No data was sent or saved.`);
}
