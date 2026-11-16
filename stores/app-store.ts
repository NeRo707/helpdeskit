import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useShallow } from 'zustand/react/shallow';
import {
  createTicketDraftSlice,
  TicketDraftSlice,
} from './slices/ticket-draft-slice';
import {
  createTablePreferencesSlice,
  TablePreferencesSlice,
} from './slices/table-preferences-slice';
import {
  createSelectionSlice,
  SelectionSlice,
} from './slices/selection-slice';
import { createUISlice, UISlice } from './slices/ui-slice';

export type AppStore = TicketDraftSlice &
  TablePreferencesSlice &
  SelectionSlice &
  UISlice;

export const useAppStore = create<AppStore>()(
  persist(
    (...a) => ({
      ...createTicketDraftSlice(...a),
      ...createTablePreferencesSlice(...a),
      ...createSelectionSlice(...a),
      ...createUISlice(...a),
    }),
    {
      name: 'helpdeskit-app-store',
      // Only persist technician preferences & drafts.
      // Selections remain ephemeral in-memory.
      partialize: (state) => ({
        ticketDraft: state.ticketDraft,
        tableDensity: state.tableDensity,
        sidebarOpen: state.sidebarOpen,
      }),
    },
  ),
);

// --- Ergonomic Selector Hooks ---

export const useTicketDraft = () =>
  useAppStore(useShallow((s) => ({
    draft: s.ticketDraft,
    setDraft: s.setTicketDraft,
    clearDraft: s.clearTicketDraft,
    hasDraft: s.hasTicketDraft,
  })));

export const useTableDensity = () =>
  useAppStore(useShallow((s) => ({
    density: s.tableDensity,
    setDensity: s.setTableDensity,
    toggleDensity: s.toggleTableDensity,
  })));

export const useSelection = () =>
  useAppStore(useShallow((s) => ({
    selectedIds: s.selectedIds,
    toggleSelectId: s.toggleSelectId,
    selectAllIds: s.selectAllIds,
    clearSelection: s.clearSelection,
    isIdSelected: s.isIdSelected,
  })));

export const useSidebar = () =>
  useAppStore(useShallow((s) => ({
    sidebarOpen: s.sidebarOpen,
    toggleSidebar: s.toggleSidebar,
    setSidebarOpen: s.setSidebarOpen,
  })));
