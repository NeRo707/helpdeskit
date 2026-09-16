'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { useUpdateNetworkDevice } from '@/hooks/use-netdevices';

interface UseNotesFormOptions {
  entityId: string;
  currentNotes: string | null;
}

export function useNotesForm({ entityId, currentNotes }: UseNotesFormOptions) {
  const [notes, setNotes] = useState(currentNotes ?? '');
  const updateDevice = useUpdateNetworkDevice(entityId);

  const isDirty = notes !== (currentNotes ?? '');
  const isPending = updateDevice.isPending;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    updateDevice.mutate(
      { notes },
      {
        onSuccess: () => {
          toast.success('Notes saved');
        },
        onError: (err) => {
          toast.error(
            err instanceof Error ? err.message : 'Failed to save notes',
          );
        },
      },
    );
  };

  return {
    notes,
    setNotes,
    isDirty,
    isPending,
    handleSubmit,
  };
}
