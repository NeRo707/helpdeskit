'use client';

import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import type { TUser } from '@/types/api';

interface UserActionDialogProps {
  user: TUser;
  isSelf: boolean;
  isLoadingUser: boolean;
  isPending: boolean;
  onConfirm: () => void;
}

export function UserActionDialog({
  user,
  isSelf,
  isLoadingUser,
  isPending,
  onConfirm,
}: UserActionDialogProps) {
  if (isLoadingUser) {
    return <span className="text-xs text-muted-foreground">Loading...</span>;
  }

  if (isSelf) {
    return <span className="text-xs text-muted-foreground">You</span>;
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="text-xs text-destructive"
          disabled={isPending}
        >
          {user.isActive ? 'Deactivate' : 'Reactivate'}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Confirm</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to {user.isActive ? 'deactivate' : 'reactivate'}{' '}
            {user.name ?? user.email}?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm} disabled={isPending}>
            Confirm
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
