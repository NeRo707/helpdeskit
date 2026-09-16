interface UserStatusBadgeProps {
  isActive: boolean;
}

export function UserStatusBadge({ isActive }: UserStatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-xs font-medium ${
        isActive
          ? 'border-success/30 bg-success/20 text-success'
          : 'border-destructive/30 bg-destructive/20 text-destructive'
      }`}
    >
      {isActive ? 'Active' : 'Inactive'}
    </span>
  );
}
