'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field';
import type { TTicketStatus, TUser } from '@/types/api';
import { useTicketActions } from '../_lib/_hooks/use-ticket-actions';

interface TicketActionsProps {
  ticketId: string;
  currentStatus: TTicketStatus;
  currentAssigneeId: string | null;
  users: TUser[];
}

export function TicketActions({
  ticketId,
  currentStatus,
  currentAssigneeId,
  users,
}: TicketActionsProps) {
  const {
    assignOpen,
    setAssignOpen,
    selectedUserId,
    setSelectedUserId,
    handleStatusChange,
    handleAssign,
    assignableUsers,
    isPending,
  } = useTicketActions({
    ticketId,
    currentAssigneeId,
    users,
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-muted-foreground">
            Update Status
          </label>
          <Select
            value={currentStatus}
            onValueChange={(v) => handleStatusChange(v as TTicketStatus)}
            disabled={isPending}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="OPEN">Open</SelectItem>
              <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
              <SelectItem value="ON_HOLD">On Hold</SelectItem>
              <SelectItem value="RESOLVED">Resolved</SelectItem>
              <SelectItem value="CLOSED">Closed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Dialog open={assignOpen} onOpenChange={setAssignOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" className="w-full">
              Assign Ticket
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Assign Ticket</DialogTitle>
            </DialogHeader>
            <FieldGroup>
              <Field>
                <FieldLabel>Select User</FieldLabel>
                <Select
                  value={selectedUserId}
                  onValueChange={setSelectedUserId}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a user" />
                  </SelectTrigger>
                  <SelectContent>
                    {assignableUsers.map((u) => (
                      <SelectItem key={u.id} value={u.id}>
                        {u.name} ({u.role})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Button
                onClick={handleAssign}
                className="w-full"
                disabled={!selectedUserId || isPending}
              >
                {isPending ? 'Assigning...' : 'Assign'}
              </Button>
            </FieldGroup>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
