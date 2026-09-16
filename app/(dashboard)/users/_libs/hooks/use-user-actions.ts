'use client';

import { toast } from 'sonner';
import type { TRole } from '@/types/api';
import { useUpdateUserRole, useToggleUserActive } from '@/hooks/use-users';
import { useCurrentUser } from '@/stores/auth-store';

export function useUserActions() {
  const currentUser = useCurrentUser();
  const updateRole = useUpdateUserRole();
  const toggleActive = useToggleUserActive();

  const handleRoleChange = (userId: string, newRole: TRole) => {
    updateRole.mutate(
      { id: userId, role: newRole },
      {
        onSuccess: () => toast.success('Role updated'),
        onError: (err) =>
          toast.error(err instanceof Error ? err.message : 'Failed to update role'),
      },
    );
  };

  const handleDeactivate = (userId: string, isActive: boolean) => {
    if (!currentUser || userId === currentUser.id) return;

    toggleActive.mutate(
      { id: userId, isActive: !isActive },
      {
        onSuccess: () =>
          toast.success(isActive ? 'User deactivated' : 'User reactivated'),
        onError: (err) =>
          toast.error(err instanceof Error ? err.message : 'Failed to update user'),
      },
    );
  };

  return {
    currentUser,
    updateRole,
    toggleActive,
    handleRoleChange,
    handleDeactivate,
  };
}
