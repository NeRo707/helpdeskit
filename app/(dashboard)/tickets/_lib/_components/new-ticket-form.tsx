'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { TTicketPriority } from '@/types/api';
import { useNewTicketForm } from '../_hooks/use-new-ticket-form';

export function NewTicketForm() {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    errors,
    isSubmitting,
    hydrated,
    hasUnsavedDraft,
    handleDiscardDraft,
    onSubmit,
  } = useNewTicketForm();

  const labelClass =
    'font-mono text-xs uppercase tracking-wider text-muted-foreground';

  return (
    <>
      {hydrated && hasUnsavedDraft && (
        <div className="mb-4 flex items-center justify-between rounded border border-border/80 bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
          <span>Autosaved draft restored</span>
          <button
            type="button"
            onClick={handleDiscardDraft}
            className="font-medium text-destructive hover:underline"
          >
            Discard Draft
          </button>
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 rounded border border-border bg-card p-6"
      >
        <div className="space-y-1.5">
          <Label className={labelClass}>Title</Label>
          <Input {...register('title', { required: true })} maxLength={200} />
          {errors.title && (
            <p className="text-xs text-destructive">Title is required</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label className={labelClass}>Priority</Label>
          <Select
            value={watch('priority')}
            onValueChange={(v) => setValue('priority', v as TTicketPriority)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'] as const).map((p) => (
                <SelectItem key={p} value={p}>
                  {p}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label className={labelClass}>Description</Label>
          <Textarea {...register('description')} rows={5} />
        </div>

        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? 'Submitting...' : 'Submit Ticket'}
        </Button>
      </form>
    </>
  );
}
