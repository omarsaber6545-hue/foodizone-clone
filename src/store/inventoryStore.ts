import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { InventoryItem, InventoryLog, InventoryFilters, InventoryUnit } from '@/types';

interface InventoryState {
  items: InventoryItem[];
  logs: InventoryLog[];
  filters: InventoryFilters;
  isLoading: boolean;
  error: string | null;

  // Actions
  setItems: (items: InventoryItem[]) => void;
  addItem: (item: InventoryItem) => void;
  updateItem: (item: InventoryItem) => void;
  removeItem: (itemId: string) => void;
  adjustStock: (itemId: string, adjustment: InventoryAdjustment) => void;

  setLogs: (logs: InventoryLog[]) => void;
  addLog: (log: InventoryLog) => void;

  setFilters: (filters: Partial<InventoryFilters>) => void;
  clearFilters: () => void;

  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;

  // Helpers
  getItem: (itemId: string) => InventoryItem | undefined;
  getLowStockItems: () => InventoryItem[];
  getOutOfStockItems: () => InventoryItem[];
  getItemsByUnit: (unit: InventoryUnit) => InventoryItem[];
  getTotalValue: () => number;
  getLogsForItem: (itemId: string) => InventoryLog[];
}

interface InventoryAdjustment {
  type: 'IN' | 'OUT' | 'ADJUSTMENT' | 'WASTE' | 'TRANSFER' | 'COUNT';
  quantity: number;
  unitCost?: number;
  referenceId?: string;
  referenceType?: string;
  notes?: string;
}

const defaultFilters: InventoryFilters = {};

export const useInventoryStore = create<InventoryState>()(
  persist(
    (set, get) => ({
      items: [],
      logs: [],
      filters: defaultFilters,
      isLoading: false,
      error: null,

      setItems: (items) => set({ items }),

      addItem: (item) =>
        set((state) => ({ items: [...state.items, item] })),

      updateItem: (updatedItem) =>
        set((state) => ({
          items: state.items.map((i) => (i.id === updatedItem.id ? updatedItem : i)),
        })),

      removeItem: (itemId) =>
        set((state) => ({
          items: state.items.filter((i) => i.id !== itemId),
        })),

      adjustStock: (itemId, adjustment) =>
        set((state) => {
          const item = state.items.find((i) => i.id === itemId);
          if (!item) return state;

          let newStock: number;
          switch (adjustment.type) {
            case 'IN':
            case 'TRANSFER':
              newStock = item.currentStock + adjustment.quantity;
              break;
            case 'OUT':
            case 'WASTE':
              newStock = Math.max(0, item.currentStock - adjustment.quantity);
              break;
            case 'ADJUSTMENT':
              newStock = item.currentStock + adjustment.quantity;
              break;
            case 'COUNT':
              newStock = adjustment.quantity;
              break;
            default:
              newStock = item.currentStock;
          }

          const log: InventoryLog = {
            id: `log-${Date.now()}`,
            branchId: item.branchId,
            inventoryItemId: itemId,
            inventoryItem: item,
            userId: 'current-user', // Would come from auth
            user: { id: 'current-user', name: 'Current User' } as any,
            type: adjustment.type,
            quantity: adjustment.quantity,
            previousStock: item.currentStock,
            newStock,
            unitCost: adjustment.unitCost,
            totalCost: adjustment.unitCost ? adjustment.unitCost * Math.abs(adjustment.quantity) : undefined,
            referenceId: adjustment.referenceId,
            referenceType: adjustment.referenceType,
            notes: adjustment.notes,
            createdAt: new Date(),
          };

          return {
            items: state.items.map((i) =>
              i.id === itemId ? { ...i, currentStock: newStock, updatedAt: new Date() } : i
            ),
            logs: [log, ...state.logs],
          };
        }),

      setLogs: (logs) => set({ logs }),

      addLog: (log) =>
        set((state) => ({ logs: [log, ...state.logs] })),

      setFilters: (filters) =>
        set((state) => ({
          filters: { ...state.filters, ...filters },
        })),

      clearFilters: () => set({ filters: defaultFilters }),

      setLoading: (loading) => set({ isLoading: loading }),

      setError: (error) => set({ error }),

      // Helpers
      getItem: (itemId) => get().items.find((i) => i.id === itemId),

      getLowStockItems: () =>
        get().items.filter((i) => i.currentStock <= i.minStock && i.isTracked && i.isActive),

      getOutOfStockItems: () =>
        get().items.filter((i) => i.currentStock <= 0 && i.isTracked && i.isActive),

      getItemsByUnit: (unit) =>
        get().items.filter((i) => i.unit === unit && i.isActive),

      getTotalValue: () =>
        get().items.reduce((sum, i) => sum + i.currentStock * i.averageCost, 0),

      getLogsForItem: (itemId) =>
        get().logs.filter((l) => l.inventoryItemId === itemId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    }),
    {
      name: 'inventory-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        filters: state.filters,
      }),
    }
  )
);