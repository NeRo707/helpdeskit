/**
 * UI Store - layout state.
 *
 * NOTE: UI state is now managed via the slices pattern in `stores/slices/ui-slice.ts`
 * and combined in `stores/app-store.ts`.
 *
 * This file re-exports `useAppStore` selectors for backwards compatibility.
 */

import { useAppStore } from './app-store';
import { useShallow } from 'zustand/react/shallow';

export const useUIStore = () =>
  useAppStore(useShallow((s) => ({
    sidebarOpen: s.sidebarOpen,
    toggleSidebar: s.toggleSidebar,
    setSidebarOpen: s.setSidebarOpen,
  })));
