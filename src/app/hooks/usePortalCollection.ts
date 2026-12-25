import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'sonner@2.0.3';
import { listPortalRecords, savePortalRecords } from '../services/modules/portalDataService';
import type { PortalId } from '../services/modules/authService';

export function usePortalCollection<T>(portal: PortalId, collection: string, seed: T[]) {
  const [records, setRecords] = useState(seed);
  const [isLoading, setIsLoading] = useState(true);
  const recordsRef = useRef(seed);
  const updateQueue = useRef(Promise.resolve());

  useEffect(() => {
    let active = true;
    listPortalRecords(portal, collection, seed)
      .then((response) => {
        if (!active) return;
        if (!response.success) {
          toast.error(response.message);
          return;
        }
        recordsRef.current = response.data;
        setRecords(response.data);
      })
      .catch((error) => {
        if (active) toast.error(error instanceof Error ? error.message : 'Unable to load saved demo data.');
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => { active = false; };
  }, [portal, collection]);

  const updateRecords = useCallback((update: (current: T[]) => T[]) => {
    if (isLoading) {
      toast.info('Saved demo data is still loading. Please retry in a moment.');
      return Promise.resolve(false);
    }

    const operation = updateQueue.current.then(async () => {
      const next = update(recordsRef.current);
      const response = await savePortalRecords(portal, collection, next);
      if (!response.success) {
        toast.error(response.message);
        return false;
      }
      recordsRef.current = response.data;
      setRecords(response.data);
      return true;
    });
    updateQueue.current = operation.then(() => undefined, () => undefined);
    return operation;
  }, [portal, collection, isLoading]);

  return { records, updateRecords, isLoading };
}
