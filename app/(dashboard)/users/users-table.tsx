'use client';

import { useUsers } from '@/hooks/use-users';
import { useUserActions } from './_libs/hooks/use-user-actions';
import { UsersTableRow } from './_libs/components/users-table-row';
import { UsersTableSkeleton } from './_libs/components/users-table-skeleton';

export function UsersTable() {
  const { data: users = [], isPending, isError } = useUsers();
  const {
    currentUser,
    updateRole,
    toggleActive,
    handleRoleChange,
    handleDeactivate,
  } = useUserActions();

  if (isError) {
    return (
      <div className="rounded border border-destructive/30 bg-destructive/10 p-6 text-center text-sm text-destructive">
        Failed to load users. Please refresh.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded border border-border bg-card">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border font-mono text-xs uppercase tracking-wider text-muted-foreground">
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Email</th>
            <th className="p-3 text-left">Role</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-left">Joined</th>
            <th className="p-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {isPending && <UsersTableSkeleton rows={4} />}

          {!isPending &&
            users.map((user) => (
              <UsersTableRow
                key={user.id}
                user={user}
                currentUserId={currentUser?.id}
                isLoadingCurrentUser={!currentUser}
                isRolePending={updateRole.isPending}
                isTogglePending={toggleActive.isPending}
                onRoleChange={handleRoleChange}
                onDeactivate={handleDeactivate}
              />
            ))}

          {!isPending && users.length === 0 && (
            <tr>
              <td colSpan={6} className="p-8 text-center text-muted-foreground">
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
