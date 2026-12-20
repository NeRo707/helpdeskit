'use client';

/**
 * RoomsTable - receives rooms from the parent's useBuilding() cache.
 * Mutations (create/update/delete) invalidate that same cache key,
 * which causes the parent to re-render with fresh data automatically.
 */

import { useRouter } from 'next/navigation';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DataTable, type Column } from '@/components/data-table';
import type { TRoom } from '@/types/api';
import { useRoomDialog } from './_libs/hooks/use-room-dialog';
import { useRoomDelete } from './_libs/hooks/use-room-delete';
import { RoomFormDialog } from './_libs/components/room-form-dialog';
import { RoomDeleteDialog } from './_libs/components/room-delete-dialog';

interface RoomsTableProps {
  buildingId: string;
  rooms: TRoom[];
  isAdmin: boolean;
}

export function RoomsTable({ buildingId, rooms, isAdmin }: RoomsTableProps) {
  const router = useRouter();

  const dialog = useRoomDialog(buildingId);
  const deletion = useRoomDelete(buildingId);

  const columns: Column<TRoom>[] = [
    { header: 'Name', accessor: 'name' },
    { header: 'Floor', accessor: (row) => row.floor || '-' },
    { header: 'Computers', accessor: (row) => row.computers?.length ?? 0 },
    ...(isAdmin
      ? [
          {
            header: 'Actions',
            accessor: (row: TRoom) => (
              <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => dialog.openEdit(row)}
                >
                  <Pencil className="h-4 w-4" />
                  <span className="sr-only">Edit {row.name}</span>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deletion.setDeleteRoom(row)}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                  <span className="sr-only">Delete {row.name}</span>
                </Button>
              </div>
            ),
          },
        ]
      : []),
  ];

  return (
    <div>
      {isAdmin && (
        <div className="mb-4 flex justify-end">
          <Button onClick={dialog.openCreate}>
            <Plus className="mr-2 h-4 w-4" />
            Add Room
          </Button>
        </div>
      )}

      <DataTable
        columns={columns}
        data={rooms}
        onRowClick={(room) => router.push(`/rooms/${room.id}`)}
        emptyMessage="No rooms found"
      />

      <RoomFormDialog
        open={dialog.open}
        editRoom={dialog.editRoom}
        name={dialog.name}
        floor={dialog.floor}
        isPending={dialog.isPending}
        onClose={dialog.close}
        onNameChange={dialog.setName}
        onFloorChange={dialog.setFloor}
        onSubmit={dialog.handleSubmit}
      />

      <RoomDeleteDialog
        room={deletion.deleteRoom}
        onClose={deletion.close}
        onConfirm={deletion.handleDelete}
      />
    </div>
  );
}
