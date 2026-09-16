import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { AssetStatusBadge } from '@/components/asset-status-badge';
import type { TNetworkDevice } from '@/types/api';

interface NetDeviceHeaderProps {
  device: TNetworkDevice;
}

export function NetDeviceHeader({ device }: NetDeviceHeaderProps) {
  return (
    <>
      {device.roomId !== null && (
        <div className="mb-6">
          <Link
            href={`/rooms/${device.roomId}`}
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="mr-1 h-4 w-4" />
            Back to Room
          </Link>
        </div>
      )}

      <div className="mb-8 flex items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {device.hostname}
          </h1>
          <p className="text-muted-foreground">
            {device.ipAddress || 'No IP address'}
          </p>
        </div>
        <AssetStatusBadge status={device.status} />
      </div>
    </>
  );
}
