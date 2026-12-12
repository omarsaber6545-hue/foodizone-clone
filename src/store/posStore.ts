import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Product, Order, OrderItem, Table, Customer, CartItem, Discount, PaymentMethod, OrderType, OrderStatus } from '@/types';

interface PosState {
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, variant?: Product['variants'][0], quantity?: number) => void;
  updateCartItem: (productId: string, variantId: string | undefined, updates: Partial<CartItem>) => void;
  removeFromCart: (productId: string, variantId: string | undefined) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartItemsCount: () => number;

  // Current Order
  currentOrder: Order | null;
  setCurrentOrder: (order: Order | null) => void;

  // Table
  selectedTable: Table | null;
  setSelectedTable: (table: Table | null) => void;

  // Customer
  selectedCustomer: Customer | null;
  setSelectedCustomer: (customer: Customer | null) => void;

  // Discount
  appliedDiscount: Discount | null;
  applyDiscount: (discount: Discount) => void;
  removeDiscount: () => void;

  // Payment
  paymentMethod: PaymentMethod | null;
  setPaymentMethod: (method: PaymentMethod | null) => void;

  // Order Type
  orderType: OrderType;
  setOrderType: (type: OrderType) => void;

  // Notes
  orderNotes: string;
  setOrderNotes: (notes: string) => void;
  kitchenNotes: string;
  setKitchenNotes: (notes: string) => void;

  // UI State
  isProcessing: boolean;
  setIsProcessing: (processing: boolean) => void;
  showModifiers: boolean;
  setShowModifiers: (show: boolean) => void;
  showPayment: boolean;
  setShowPayment: (show: boolean) => void;

  // Offline
  pendingOrders: Order[];
  addPendingOrder: (order: Order) => void;
  removePendingOrder: (orderId: string) => void;
  syncPendingOrders: () => Promise<void>;

  // Helpers
  canCheckout: () => boolean;
  getSubtotal: () => number;
  getDiscountAmount: () => number;
  getTaxAmount: () => number;
  getServiceCharge: () => number;
  getDeliveryFee: () => number;
  getGrandTotal: () => number;
  getChangeAmount: (paid: number) => number;
}

const SERVICE_CHARGE_RATE = 0;
const DELIVERY_FEES: Record<OrderType, number> = {
  DINE_IN: 0,
  TAKEAWAY: 0,
  DELIVERY: 15,
  ONLINE: 0,
  WHATSAPP: 0,
};

export const usePosStore = create<PosState>()(
  persist(
    (set, get) => ({
      // Cart
      cart: [],
      addToCart: (product, variant, quantity = 1) => {
        set((state) => {
          const existingIndex = state.cart.findIndex(
            (item) => item.product.id === product.id && item.variant?.id === variant?.id
          );

          const modifiers: OrderItem['modifiers'] = [];
          const subtotal = (variant?.priceAdjust ? product.salePrice || product.basePrice + variant.priceAdjust : product.salePrice || product.basePrice) * quantity;

          if (existingIndex >= 0) {
            const newCart = [...state.cart];
            newCart[existingIndex] = {
              ...newCart[existingIndex],
              quantity: newCart[existingIndex].quantity + quantity,
              subtotal: newCart[existingIndex].subtotal + subtotal,
            };
            return { cart: newCart };
          }

          return {
            cart: [
              ...state.cart,
              {
                product,
                variant,
                quantity,
                modifiers,
                subtotal,
              },
            ],
          };
        });
      },

      updateCartItem: (productId, variantId, updates) => {
        set((state) => ({
          cart: state.cart.map((item) =>
            item.product.id === productId && item.variant?.id === variantId
              ? { ...item, ...updates }
              : item
          ),
        }));
      },

      removeFromCart: (productId, variantId) => {
        set((state) => ({
          cart: state.cart.filter(
            (item) => !(item.product.id === productId && item.variant?.id === variantId)
          ),
        }));
      },

      clearCart: () => set({ cart: [] }),

      getCartTotal: () => {
        return get().cart.reduce((sum, item) => sum + item.subtotal, 0);
      },

      getCartItemsCount: () => {
        return get().cart.reduce((sum, item) => sum + item.quantity, 0);
      },

      // Current Order
      currentOrder: null,
      setCurrentOrder: (order) => set({ currentOrder: order }),

      // Table
      selectedTable: null,
      setSelectedTable: (table) => set({ selectedTable: table }),

      // Customer
      selectedCustomer: null,
      setSelectedCustomer: (customer) => set({ selectedCustomer: customer }),

      // Discount
      appliedDiscount: null,
      applyDiscount: (discount) => set({ appliedDiscount: discount }),
      removeDiscount: () => set({ appliedDiscount: null }),

      // Payment
      paymentMethod: null,
      setPaymentMethod: (method) => set({ paymentMethod: method }),

      // Order Type
      orderType: 'DINE_IN',
      setOrderType: (type) => set({ orderType: type }),

      // Notes
      orderNotes: '',
      setOrderNotes: (notes) => set({ orderNotes: notes }),
      kitchenNotes: '',
      setKitchenNotes: (notes) => set({ kitchenNotes: notes }),

      // UI State
      isProcessing: false,
      setIsProcessing: (processing) => set({ isProcessing: processing }),
      showModifiers: false,
      setShowModifiers: (show) => set({ showModifiers: show }),
      showPayment: false,
      setShowPayment: (show) => set({ showPayment: show }),

      // Offline
      pendingOrders: [],
      addPendingOrder: (order) =>
        set((state) => ({ pendingOrders: [...state.pendingOrders, order] })),
      removePendingOrder: (orderId) =>
        set((state) => ({
          pendingOrders: state.pendingOrders.filter((o) => o.id !== orderId),
        })),
      syncPendingOrders: async () => {
        // Implementation would sync with server
        const { pendingOrders, removePendingOrder } = get();
        for (const order of pendingOrders) {
          try {
            // await api.createOrder(order.branchId, order);
            removePendingOrder(order.id);
          } catch {
            // Keep in pending
          }
        }
      },

      // Helpers
      canCheckout: () => {
        const { cart, paymentMethod } = get();
        return cart.length > 0 && !!paymentMethod;
      },

      getSubtotal: () => {
        return get().cart.reduce((sum, item) => sum + item.subtotal, 0);
      },

      getDiscountAmount: () => {
        const { appliedDiscount, getSubtotal } = get();
        if (!appliedDiscount) return 0;
        const subtotal = getSubtotal();
        if (appliedDiscount.type === 'PERCENTAGE') {
          return Math.min(
            (subtotal * appliedDiscount.value) / 100,
            appliedDiscount.maxAmount || subtotal
          );
        }
        return Math.min(appliedDiscount.value, subtotal);
      },

      getTaxAmount: () => {
        const { getSubtotal, getDiscountAmount } = get();
        const taxable = getSubtotal() - getDiscountAmount();
        // Calculate tax per item based on tax rates
        return get().cart.reduce((sum, item) => {
          const itemTotal = item.subtotal;
          const itemDiscount = (itemTotal / getSubtotal()) * getDiscountAmount();
          const taxableAmount = itemTotal - itemDiscount;
          return sum + taxableAmount * item.product.taxRate;
        }, 0);
      },

      getServiceCharge: () => {
        const { getSubtotal, getDiscountAmount } = get();
        const base = getSubtotal() - getDiscountAmount();
        return base * SERVICE_CHARGE_RATE;
      },

      getDeliveryFee: () => {
        const { orderType } = get();
        return DELIVERY_FEES[orderType] || 0;
      },

      getGrandTotal: () => {
        const {
          getSubtotal,
          getDiscountAmount,
          getTaxAmount,
          getServiceCharge,
          getDeliveryFee,
        } = get();
        return (
          getSubtotal() -
          getDiscountAmount() +
          getTaxAmount() +
          getServiceCharge() +
          getDeliveryFee()
        );
      },

      getChangeAmount: (paid: number) => {
        const { getGrandTotal } = get();
        return Math.max(0, paid - getGrandTotal());
      },
    }),
    {
      name: 'pos-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        cart: state.cart,
        selectedTable: state.selectedTable,
        selectedCustomer: state.selectedCustomer,
        appliedDiscount: state.appliedDiscount,
        paymentMethod: state.paymentMethod,
        orderType: state.orderType,
        orderNotes: state.orderNotes,
        kitchenNotes: state.kitchenNotes,
        pendingOrders: state.pendingOrders,
      }),
    }
  )
);