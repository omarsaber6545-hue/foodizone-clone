import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { KitchenTicket, KitchenStation, KitchenFilters } from '@/types';

interface KitchenState {
  tickets: KitchenTicket[];
  stations: KitchenStation[];
  selectedStation: KitchenStation | null;
  filters: KitchenFilters;
  soundEnabled: boolean;
  autoPrint: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  setTickets: (tickets: KitchenTicket[]) => void;
  addTicket: (ticket: KitchenTicket) => void;
  updateTicket: (ticket: KitchenTicket) => void;
  removeTicket: (ticketId: string) => void;
  updateTicketStatus: (ticketId: string, status: KitchenTicket['status']) => void;
  updateTicketItemStatus: (ticketId: string, itemId: string, status: KitchenTicketItem['status']) => void;

  setStations: (stations: KitchenStation[]) => void;
  setSelectedStation: (station: KitchenStation | null) => void;

  setFilters: (filters: Partial<KitchenFilters>) => void;
  clearFilters: () => void;

  setSoundEnabled: (enabled: boolean) => void;
  setAutoPrint: (enabled: boolean) => void;

  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;

  // Helpers
  getTicketsByStatus: (status: KitchenTicket['status']) => KitchenTicket[];
  getTicketsByStation: (stationId: string) => KitchenTicket[];
  getPendingCount: () => number;
  getInProgressCount: () => number;
  getReadyCount: () => number;
  getAveragePrepTime: () => number;
}

interface KitchenTicketItem {
  orderItemId: string;
  name: string;
  quantity: number;
  modifiers: { modifierId: string; modifierName: string; optionId: string; optionName: string; priceAdjust: number }[];
  notes?: string;
  status: 'PENDING' | 'PREPARING' | 'READY' | 'SERVED';
}

const defaultFilters: KitchenFilters = {};

export const useKitchenStore = create<KitchenState>()(
  persist(
    (set, get) => ({
      tickets: [],
      stations: [],
      selectedStation: null,
      filters: defaultFilters,
      soundEnabled: true,
      autoPrint: false,
      isLoading: false,
      error: null,

      setTickets: (tickets) => set({ tickets }),

      addTicket: (ticket) =>
        set((state) => ({
          tickets: [ticket, ...state.tickets].sort((a, b) => b.priority - a.priority || new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()),
        })),

      updateTicket: (updatedTicket) =>
        set((state) => ({
          tickets: state.tickets.map((t) => (t.id === updatedTicket.id ? updatedTicket : t)),
        })),

      removeTicket: (ticketId) =>
        set((state) => ({
          tickets: state.tickets.filter((t) => t.id !== ticketId),
        })),

      updateTicketStatus: (ticketId, status) =>
        set((state) => ({
          tickets: state.tickets.map((t) =>
            t.id === ticketId
              ? {
                  ...t,
                  status,
                  ...(status === 'IN_PROGRESS' && { startedAt: new Date() }),
                  ...(status === 'READY' && { completedAt: new Date() }),
                }
              : t
          ),
        })),

      updateTicketItemStatus: (ticketId, itemId, status) =>
        set((state) => ({
          tickets: state.tickets.map((t) =>
            t.id === ticketId
              ? {
                  ...t,
                  items: t.items.map((item) =>
                    item.orderItemId === itemId ? { ...item, status } : item
                  ),
                }
              : t
          ),
        })),

      setStations: (stations) => set({ stations }),

      setSelectedStation: (station) => set({ selectedStation: station }),

      setFilters: (filters) =>
        set((state) => ({
          filters: { ...state.filters, ...filters },
        })),

      clearFilters: () => set({ filters: defaultFilters }),

      setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),

      setAutoPrint: (enabled) => set({ autoPrint: enabled }),

      setLoading: (loading) => set({ isLoading: loading }),

      setError: (error) => set({ error }),

      // Helpers
      getTicketsByStatus: (status) => {
        const { tickets, filters } = get();
        let filtered = tickets.filter((t) => t.status === status);

        if (filters.stationId) {
          filtered = filtered.filter((t) => t.items.some((item) => item.stationId === filters.stationId));
        }

        if (filters.search) {
          const search = filters.search.toLowerCase();
          filtered = filtered.filter(
            (t) =>
              t.ticketNumber.toLowerCase().includes(search) ||
              t.items.some((item) => item.name.toLowerCase().includes(search))
          );
        }

        return filtered.sort((a, b) => b.priority - a.priority || new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      },

      getTicketsByStation: (stationId) => {
        const { tickets } = get();
        return tickets.filter((t) =>
          t.items.some((item) => item.stationId === stationId)
        );
      },

      getPendingCount: () => get().tickets.filter((t) => t.status === 'NEW').length,

      getInProgressCount: () => get().tickets.filter((t) => t.status === 'IN_PROGRESS').length,

      getReadyCount: () => get().tickets.filter((t) => t.status === 'READY').length,

      getAveragePrepTime: () => {
        const { tickets } = get();
        const completed = tickets.filter((t) => t.completedAt && t.startedAt);
        if (completed.length === 0) return 0;

        const totalMinutes = completed.reduce((sum, t) => {
          const start = new Date(t.startedAt!).getTime();
          const end = new Date(t.completedAt!).getTime();
          return sum + (end - start) / 60000;
        }, 0);

        return Math.round(totalMinutes / completed.length);
      },
    }),
    {
      name: 'kitchen-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        selectedStation: state.selectedStation,
        filters: state.filters,
        soundEnabled: state.soundEnabled,
        autoPrint: state.autoPrint,
      }),
    }
  )
);