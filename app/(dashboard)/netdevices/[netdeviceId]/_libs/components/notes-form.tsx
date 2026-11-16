'use client';

import { Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useNotesForm } from '../hooks/use-notes-form';

interface NotesFormProps {
  entityId: string;
  currentNotes: string | null;
}

export function NotesForm({ entityId, currentNotes }: NotesFormProps) {
  const { notes, setNotes, isDirty, isPending, handleSubmit } = useNotesForm({
    entityId,
    currentNotes,
  });

  return (
    <form onSubmit={handleSubmit} className="mt-6">
      <div className="flex gap-2">
        <Textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add notes..."
          rows={2}
          className="flex-1 h-24 bg-card!"
        />
        <Button
          className="w-24 h-24"
          type="submit"
          size="icon"
          disabled={isPending || !isDirty}
          aria-label="Save notes"
        >
          <Save className="size-7" />
        </Button>
      </div>
    </form>
  );
}
