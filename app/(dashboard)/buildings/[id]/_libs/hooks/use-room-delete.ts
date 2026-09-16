'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { useDeleteRoom } from '@/hooks/use-buildings';
import type { TRoom } from '@/types/api';

export function useRoomDelete(buildingId: string) {
  const [deleteRoom, setDeleteRoom] = useState<TRoom | null>(null);
  const deleteRoomMutation = useDeleteRoom(buildingId);

  const handleDelete = () => {
    if (!deleteRoom) return;

    deleteRoomMutation.mutate(deleteRoom.id, {
      onSuccess: () => {
        toast.success('Room deleted');
        setDeleteRoom(null);
      },
      onError: (err) =>
        toast.error(
          err instanceof Error ? err.message : 'Failed to delete room',
        ),
    });
  };

  const close = () => setDeleteRoom(null);

  return {
    deleteRoom,
    setDeleteRoom,
    isPending: deleteRoomMutation.isPending,
    handleDelete,
    close,
  };
}
