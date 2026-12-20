import { StateCreator } from 'zustand';
import type { TTicketPriority } from '@/types/api';

export interface TicketDraft {
  title: string;
  description: string;
  priority: TTicketPriority;
  computerId: string;
}

export interface TicketDraftSlice {
  ticketDraft: TicketDraft;
  setTicketDraft: (partial: Partial<TicketDraft>) => void;
  clearTicketDraft: () => void;
  hasTicketDraft: () => boolean;
}

export const INITIAL_TICKET_DRAFT: TicketDraft = {
  title: '',
  description: '',
  priority: 'MEDIUM',
  computerId: '',
};

export const createTicketDraftSlice: StateCreator<
  TicketDraftSlice,
  [],
  [],
  TicketDraftSlice
> = (set, get) => ({
  ticketDraft: INITIAL_TICKET_DRAFT,
  setTicketDraft: (partial) =>
    set((state) => ({
      ticketDraft: { ...state.ticketDraft, ...partial },
    })),
  clearTicketDraft: () =>
    set({
      ticketDraft: INITIAL_TICKET_DRAFT,
    }),
  hasTicketDraft: () => {
    const draft = get().ticketDraft;
    return Boolean(
      draft.title.trim() ||
        draft.description.trim() ||
        draft.computerId.trim() ||
        draft.priority !== 'MEDIUM',
    );
  },
});
