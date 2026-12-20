'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import type { TTicketPriority } from '@/types/api';
import { useCreateTicket } from '@/hooks/use-tickets';
import { useTicketDraft } from '@/stores/app-store';

export interface NewTicketFormValues {
  title: string;
  description: string;
  priority: TTicketPriority;
  computerId: string;
}

const DEFAULT_FORM_VALUES: NewTicketFormValues = {
  title: '',
  description: '',
  priority: 'MEDIUM',
  computerId: '',
};

export function useNewTicketForm() {
  const router = useRouter();
  const createTicket = useCreateTicket();
  const { draft, setDraft, clearDraft } = useTicketDraft();
  const [hydrated, setHydrated] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<NewTicketFormValues>({
    defaultValues: DEFAULT_FORM_VALUES,
  });

  // Hydrate form from persistent draft once mounted on client
  useEffect(() => {
    setHydrated(true);
    if (draft.title || draft.description || draft.priority !== 'MEDIUM') {
      reset({
        title: draft.title,
        description: draft.description,
        priority: draft.priority,
        computerId: draft.computerId,
      });
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Autosave changes to Zustand draft
  useEffect(() => {
    if (!hydrated) return;

    const subscription = watch((values) => {
      setDraft({
        title: values.title ?? '',
        description: values.description ?? '',
        priority: (values.priority as TTicketPriority) ?? 'MEDIUM',
        computerId: values.computerId ?? '',
      });
    });

    return () => subscription.unsubscribe();
  }, [watch, hydrated, setDraft]);

  const hasUnsavedDraft = Boolean(
    draft.title.trim() ||
      draft.description.trim() ||
      draft.priority !== 'MEDIUM',
  );

  const handleDiscardDraft = () => {
    clearDraft();
    reset(DEFAULT_FORM_VALUES);
    toast.info('Draft discarded');
  };

  const onSubmit = (data: NewTicketFormValues) => {
    createTicket.mutate(
      {
        title: data.title,
        description: data.description,
        priority: data.priority,
      },
      {
        onSuccess: (ticket) => {
          clearDraft();
          toast.success('Ticket created successfully');
          router.push(`/tickets/${ticket.id}`);
        },
        onError: (err) =>
          toast.error(
            err instanceof Error ? err.message : 'Failed to create ticket',
          ),
      },
    );
  };

  return {
    register,
    handleSubmit,
    setValue,
    watch,
    errors,
    isSubmitting: createTicket.isPending,
    hydrated,
    hasUnsavedDraft,
    handleDiscardDraft,
    onSubmit,
  };
}
