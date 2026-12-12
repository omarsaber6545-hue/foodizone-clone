import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { User, AuthState } from '@/types';

interface AuthStore extends AuthState {
  login: (user: User, accessToken: string) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  hasRole: (roles: User['role'][]) => boolean;
  hasPermission: (permission: string) => boolean;
}

const rolePermissions: Record<User['role'], string[]> = {
  OWNER: ['*'],
  ADMIN: [
    'branches:*', 'users:*', 'products:*', 'categories:*',
    'orders:*', 'kitchen:*', 'inventory:*', 'recipes:*',
    'delivery:*', 'whatsapp:*', 'reservations:*', 'customers:*',
    'staff:*', 'analytics:*', 'expenses:*', 'settings:*',
    'zatca:*', 'reports:*'
  ],
  MANAGER: [
    'branches:read', 'users:read', 'users:create', 'users:update',
    'products:*', 'categories:*', 'orders:*', 'kitchen:*',
    'inventory:*', 'recipes:*', 'delivery:*', 'whatsapp:*',
    'reservations:*', 'customers:*', 'staff:read', 'staff:create',
    'staff:update', 'analytics:read', 'expenses:read', 'expenses:create',
    'settings:read', 'reports:read'
  ],
  CASHIER: [
    'products:read', 'categories:read', 'orders:create', 'orders:read',
    'orders:update', 'customers:read', 'customers:create',
    'payments:*', 'reports:read'
  ],
  KITCHEN: [
    'products:read', 'categories:read', 'orders:read',
    'kitchen:*', 'inventory:read'
  ],
  WAITER: [
    'products:read', 'categories:read', 'orders:read', 'orders:update',
    'tables:*', 'customers:read'
  ],
  DELIVERY: [
    'orders:read', 'delivery:*', 'customers:read'
  ],
  ACCOUNTANT: [
    'orders:read', 'analytics:read', 'expenses:*', 'reports:*',
    'zatca:*', 'settings:read'
  ],
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      session: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: (user, accessToken) => {
        // Store token in cookie (httpOnly handled by server)
        document.cookie = `access_token=${accessToken}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`;
        set({
          user,
          isAuthenticated: true,
          error: null,
        });
      },

      logout: () => {
        document.cookie = 'access_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
        document.cookie = 'refresh_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
        set({
          user: null,
          session: null,
          isAuthenticated: false,
          error: null,
        });
      },

      updateUser: (userData) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        }));
      },

      setLoading: (loading) => set({ isLoading: loading }),

      setError: (error) => set({ error }),

      hasRole: (roles) => {
        const { user } = get();
        if (!user) return false;
        return roles.includes(user.role);
      },

      hasPermission: (permission) => {
        const { user, hasRole } = get();
        if (!user) return false;
        if (user.role === 'OWNER') return true;

        const permissions = rolePermissions[user.role] || [];
        if (permissions.includes('*')) return true;
        if (permissions.includes(permission)) return true;

        // Check wildcard permissions (e.g., 'orders:*' matches 'orders:create')
        const [resource] = permission.split(':');
        return permissions.some((p) => p === `${resource}:*`);
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

// Helper hook for permissions
export function usePermissions() {
  const hasPermission = useAuthStore((state) => state.hasPermission);
  const hasRole = useAuthStore((state) => state.hasRole);
  const user = useAuthStore((state) => state.user);

  return {
    hasPermission,
    hasRole,
    user,
    can: hasPermission,
    is: hasRole,
  };
}