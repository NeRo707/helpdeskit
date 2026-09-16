'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { TRole } from '@/types/api';

interface UserRoleSelectProps {
  role: TRole;
  disabled?: boolean;
  onRoleChange: (newRole: TRole) => void;
}

export function UserRoleSelect({
  role,
  disabled = false,
  onRoleChange,
}: UserRoleSelectProps) {
  return (
    <Select
      value={role}
      onValueChange={(value) => onRoleChange(value as TRole)}
      disabled={disabled}
    >
      <SelectTrigger className="h-7 w-32.5 text-xs">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="ADMIN">ADMIN</SelectItem>
        <SelectItem value="TECHNICIAN">TECHNICIAN</SelectItem>
        <SelectItem value="USER">USER</SelectItem>
      </SelectContent>
    </Select>
  );
}
