'use client';

import { Skeleton } from '@/components/ui/skeleton';
import { useNetworkDevice } from '@/hooks/use-netdevices';
import { useUserRole } from '@/stores/auth-store';
import { NetDeviceHeader } from './_libs/components/net-device-header';
import { NetDeviceInfoCard } from './_libs/components/net-device-info-card';
import { NotesForm } from './_libs/components/notes-form';

interface NetDeviceDetailClientProps {
  netdeviceId: string;
}

export function NetDeviceDetailClient({
  netdeviceId,
}: NetDeviceDetailClientProps) {
  const role = useUserRole();
  const canEdit = role === 'ADMIN' || role === 'TECHNICIAN';
  const { data: networkDevice, isPending, isError } =
    useNetworkDevice(netdeviceId);

  if (isPending) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-9 w-64" />
        <Skeleton className="h-48 w-full rounded border" />
      </div>
    );
  }

  if (isError || !networkDevice) {
    return (
      <div className="rounded border border-destructive/30 bg-destructive/10 p-6 text-center text-sm text-destructive">
        Failed to load network device. It may not exist or you may not have access.
      </div>
    );
  }

  return (
    <div>
      <NetDeviceHeader device={networkDevice} />
      <NetDeviceInfoCard device={networkDevice} />
      {canEdit && (
        <NotesForm
          entityId={netdeviceId}
          currentNotes={networkDevice.notes}
        />
      )}
    </div>
  );
}
