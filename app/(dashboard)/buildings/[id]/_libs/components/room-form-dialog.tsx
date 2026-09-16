'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field';
import type { TRoom } from '@/types/api';

interface RoomFormDialogProps {
  open: boolean;
  editRoom: TRoom | null;
  name: string;
  floor: string;
  isPending: boolean;
  onClose: () => void;
  onNameChange: (name: string) => void;
  onFloorChange: (floor: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function RoomFormDialog({
  open,
  editRoom,
  name,
  floor,
  isPending,
  onClose,
  onNameChange,
  onFloorChange,
  onSubmit,
}: RoomFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{editRoom ? 'Edit Room' : 'Add New Room'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="room-name">Name</FieldLabel>
              <Input
                id="room-name"
                value={name}
                onChange={(e) => onNameChange(e.target.value)}
                placeholder="Room name"
                required
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="room-floor">Floor</FieldLabel>
              <Input
                id="room-floor"
                value={floor}
                onChange={(e) => onFloorChange(e.target.value)}
                placeholder="Floor (optional)"
              />
            </Field>
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending
                ? 'Saving...'
                : editRoom
                  ? 'Update Room'
                  : 'Create Room'}
            </Button>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  );
}
