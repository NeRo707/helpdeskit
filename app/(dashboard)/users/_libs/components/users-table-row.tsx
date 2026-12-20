'use client';

import { formatDate } from '@/lib/format';
import type { TUser, TRole } from '@/types/api';
import { UserRoleSelect } from './user-role-select';
import { UserStatusBadge } from './user-status-badge';
import { UserActionDialog } from './user-action-dialog';

interface UsersTableRowProps {
  user: TUser;
  currentUserId?: string;
  isLoadingCurrentUser: boolean;
  isRolePending: boolean;
  isTogglePending: boolean;
  onRoleChange: (userId: string, newRole: TRole) => void;
  onDeactivate: (userId: string, isActive: boolean) => void;
}

export function UsersTableRow({
  user,
  currentUserId,
  isLoadingCurrentUser,
  isRolePending,
  isTogglePending,
  onRoleChange,
  onDeactivate,
}: UsersTableRowProps) {
  const isSelf = !!currentUserId && user.id === currentUserId;
  const isRoleDisabled = isLoadingCurrentUser || isSelf || isRolePending;

  return (
    <tr className="border-b border-border">
      <td className="p-3 font-medium">{user.name ?? '-'}</td>
      <td className="p-3 text-muted-foreground">{user.email}</td>
      <td className="p-3">
        <UserRoleSelect
          role={user.role}
          disabled={isRoleDisabled}
          onRoleChange={(newRole) => onRoleChange(user.id, newRole)}
        />
      </td>
      <td className="p-3">
        <UserStatusBadge isActive={user.isActive} />
      </td>
      <td className="whitespace-nowrap p-3 text-muted-foreground">
        {formatDate(user.createdAt)}
      </td>
      <td className="p-3">
        <UserActionDialog
          user={user}
          isSelf={isSelf}
          isLoadingUser={isLoadingCurrentUser}
          isPending={isTogglePending}
          onConfirm={() => onDeactivate(user.id, user.isActive)}
        />
      </td>
    </tr>
  );
}
