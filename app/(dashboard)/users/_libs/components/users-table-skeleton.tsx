import { Skeleton } from '@/components/ui/skeleton';

interface UsersTableSkeletonProps {
  rows?: number;
}

export function UsersTableSkeleton({ rows = 4 }: UsersTableSkeletonProps) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <tr key={i} className="border-b border-border">
          {Array.from({ length: 6 }).map((_, j) => (
            <td key={j} className="p-3">
              <Skeleton className="h-4 w-full" />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}
