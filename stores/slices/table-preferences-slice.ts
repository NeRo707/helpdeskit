import { StateCreator } from 'zustand';

export type TableDensity = 'compact' | 'comfortable';

export interface TablePreferencesSlice {
  tableDensity: TableDensity;
  setTableDensity: (density: TableDensity) => void;
  toggleTableDensity: () => void;
}

export const createTablePreferencesSlice: StateCreator<
  TablePreferencesSlice,
  [],
  [],
  TablePreferencesSlice
> = (set) => ({
  tableDensity: 'comfortable',
  setTableDensity: (tableDensity) => set({ tableDensity }),
  toggleTableDensity: () =>
    set((state) => ({
      tableDensity:
        state.tableDensity === 'comfortable' ? 'compact' : 'comfortable',
    })),
});
