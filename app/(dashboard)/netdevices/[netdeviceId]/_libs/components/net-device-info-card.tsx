import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { TNetworkDevice } from '@/types/api';

interface NetDeviceInfoCardProps {
  device: TNetworkDevice;
}

export function NetDeviceInfoCard({ device }: NetDeviceInfoCardProps) {
  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Network Device Details</CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="text-sm font-medium text-muted-foreground">
              Hostname
            </dt>
            <dd className="text-sm">{device.hostname || '-'}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">
              IP Address
            </dt>
            <dd className="text-sm">{device.ipAddress || '-'}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">
              MAC Address
            </dt>
            <dd className="text-sm font-mono">{device.macAddress || '-'}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Type</dt>
            <dd className="text-sm">{device.type}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Brand</dt>
            <dd className="text-sm">{device.brand || '-'}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Model</dt>
            <dd className="text-sm">{device.model || '-'}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">
              Serial Number
            </dt>
            <dd className="text-sm font-mono">{device.serialNumber || '-'}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Ports</dt>
            <dd className="text-sm">{device.ports ?? '-'}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">
              Purchase Date
            </dt>
            <dd className="text-sm">
              {device.purchaseDate
                ? new Date(device.purchaseDate).toLocaleDateString()
                : '-'}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">
              Warranty End
            </dt>
            <dd className="text-sm">
              {device.warrantyEnd
                ? new Date(device.warrantyEnd).toLocaleDateString()
                : '-'}
            </dd>
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <dt className="text-sm font-medium text-muted-foreground">Notes</dt>
            <dd className="text-sm">{device.notes || '-'}</dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}
