'use client';

import { ConfirmDialog } from '@/components/confirm-dialog';
import type { TRoom } from '@/types/api';

interface RoomDeleteDialogProps {
  room: TRoom | null;
  onClose: () => void;
  onConfirm: () => void;
}

export function RoomDeleteDialog({
  room,
  onClose,
  onConfirm,
}: RoomDeleteDialogProps) {
  return (
    <ConfirmDialog
      open={!!room}
      onOpenChange={(o) => !o && onClose()}
      title="Delete Room"
      description={`Are you sure you want to delete "${room?.name}"? This action cannot be undone.`}
      confirmLabel="Delete"
      onConfirm={onConfirm}
      variant="destructive"
    />
  );
}
