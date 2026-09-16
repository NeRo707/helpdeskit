'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import type { TTicketStatus, TUser } from '@/types/api';
import { useUpdateTicketStatus, useAssignTicket } from '@/hooks/use-tickets';

interface UseTicketActionsOptions {
  ticketId: string;
  currentAssigneeId: string | null;
  users: TUser[];
}

export function useTicketActions({
  ticketId,
  currentAssigneeId,
  users,
}: UseTicketActionsOptions) {
  const [assignOpen, setAssignOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(
    currentAssigneeId || '',
  );

  const updateStatus = useUpdateTicketStatus();
  const assignTicket = useAssignTicket();

  const handleStatusChange = (newStatus: TTicketStatus) => {
    updateStatus.mutate(
      { id: ticketId, status: newStatus },
      {
        onSuccess: () => toast.success('Status updated'),
        onError: (err) =>
          toast.error(
            err instanceof Error ? err.message : 'Failed to update status',
          ),
      },
    );
  };

  const handleAssign = () => {
    if (!selectedUserId) return;
    assignTicket.mutate(
      { id: ticketId, assignedToId: selectedUserId },
      {
        onSuccess: () => {
          toast.success('Ticket assigned');
          setAssignOpen(false);
        },
        onError: (err) =>
          toast.error(
            err instanceof Error ? err.message : 'Failed to assign ticket',
          ),
      },
    );
  };

  const assignableUsers = users.filter(
    (u) => u.role === 'ADMIN' || u.role === 'TECHNICIAN',
  );

  const isPending = updateStatus.isPending || assignTicket.isPending;

  return {
    assignOpen,
    setAssignOpen,
    selectedUserId,
    setSelectedUserId,
    handleStatusChange,
    handleAssign,
    assignableUsers,
    isPending,
  };
}
