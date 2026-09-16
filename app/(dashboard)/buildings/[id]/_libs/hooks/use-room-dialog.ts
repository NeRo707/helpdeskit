'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { useCreateRoom, useUpdateRoom } from '@/hooks/use-buildings';
import type { TRoom } from '@/types/api';

export function useRoomDialog(buildingId: string) {
  const [open, setOpen] = useState(false);
  const [editRoom, setEditRoom] = useState<TRoom | null>(null);
  const [name, setName] = useState('');
  const [floor, setFloor] = useState('');

  const createRoom = useCreateRoom(buildingId);
  const updateRoom = useUpdateRoom(buildingId);

  const isPending = createRoom.isPending || updateRoom.isPending;

  const openCreate = () => {
    setEditRoom(null);
    setName('');
    setFloor('');
    setOpen(true);
  };

  const openEdit = (room: TRoom) => {
    setEditRoom(room);
    setName(room.name);
    setFloor(room.floor || '');
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    setEditRoom(null);
    setName('');
    setFloor('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = { name, floor: floor || null };

    if (editRoom) {
      updateRoom.mutate(
        { roomId: editRoom.id, data },
        {
          onSuccess: () => {
            toast.success('Room updated');
            close();
          },
          onError: (err) =>
            toast.error(
              err instanceof Error ? err.message : 'Failed to update room',
            ),
        },
      );
    } else {
      createRoom.mutate(data, {
        onSuccess: () => {
          toast.success('Room created');
          close();
        },
        onError: (err) =>
          toast.error(
            err instanceof Error ? err.message : 'Failed to create room',
          ),
      });
    }
  };

  return {
    open,
    setOpen,
    editRoom,
    name,
    setName,
    floor,
    setFloor,
    isPending,
    openCreate,
    openEdit,
    close,
    handleSubmit,
  };
}
