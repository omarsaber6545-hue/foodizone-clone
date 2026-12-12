import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { getCookie, deleteCookie } from './utils';
import type { ApiResponse, PaginatedResponse } from '@/types';

// ============================================
// API CLIENT
// ============================================

class ApiClient {
  private client: AxiosInstance;
  private refreshTokenPromise: Promise<string> | null = null;

  constructor() {
    this.client = axios.create({
      baseURL: '/api',
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 30000,
      withCredentials: true,
    });

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    // Request interceptor - add auth token
    this.client.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const token = getCookie('access_token');
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor - handle token refresh
    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            const newToken = await this.refreshAccessToken();
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${newToken}`;
            }
            return this.client(originalRequest);
          } catch {
            this.handleAuthError();
            return Promise.reject(error);
          }
        }

        return Promise.reject(this.formatError(error));
      }
    );
  }

  private async refreshAccessToken(): Promise<string> {
    if (this.refreshTokenPromise) {
      return this.refreshTokenPromise;
    }

    this.refreshTokenPromise = (async () => {
      const response = await axios.post<{ accessToken: string }>(
        '/api/auth/refresh',
        {},
        { withCredentials: true }
      );
      return response.data.accessToken;
    })();

    try {
      return await this.refreshTokenPromise;
    } finally {
      this.refreshTokenPromise = null;
    }
  }

  private handleAuthError(): void {
    deleteCookie('access_token');
    deleteCookie('refresh_token');
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  }

  private formatError(error: AxiosError): Error & { status?: number; code?: string } {
    const customError = new Error(
      error.response?.data?.message || error.message || 'حدث خطأ غير متوقع'
    ) as Error & { status?: number; code?: string };

    customError.status = error.response?.status;
    customError.code = error.response?.data?.code as string;

    return customError;
  }

  // ============================================
  // HTTP METHODS
  // ============================================

  async get<T>(url: string, params?: Record<string, unknown>): Promise<T> {
    const response = await this.client.get<ApiResponse<T>>(url, { params });
    return response.data.data as T;
  }

  async getPaginated<T>(
    url: string,
    params?: Record<string, unknown>
  ): Promise<PaginatedResponse<T>> {
    const response = await this.client.get<PaginatedResponse<T>>(url, { params });
    return response.data;
  }

  async post<T>(url: string, data?: unknown): Promise<T> {
    const response = await this.client.post<ApiResponse<T>>(url, data);
    return response.data.data as T;
  }

  async put<T>(url: string, data?: unknown): Promise<T> {
    const response = await this.client.put<ApiResponse<T>>(url, data);
    return response.data.data as T;
  }

  async patch<T>(url: string, data?: unknown): Promise<T> {
    const response = await this.client.patch<ApiResponse<T>>(url, data);
    return response.data.data as T;
  }

  async delete<T>(url: string): Promise<T> {
    const response = await this.client.delete<ApiResponse<T>>(url);
    return response.data.data as T;
  }

  async upload<T>(url: string, formData: FormData): Promise<T> {
    const response = await this.client.post<ApiResponse<T>>(url, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data as T;
  }

  // ============================================
  // AUTH
  // ============================================

  async login(email: string, password: string, rememberMe: boolean = false) {
    return this.post<{ user: User; accessToken: string }>('/auth/login', {
      email,
      password,
      rememberMe,
    });
  }

  async signup(data: SignupData) {
    return this.post<{ user: User; accessToken: string }>('/auth/signup', data);
  }

  async logout() {
    return this.post('/auth/logout');
  }

  async forgotPassword(email: string) {
    return this.post('/auth/forgot-password', { email });
  }

  async resetPassword(token: string, password: string) {
    return this.post('/auth/reset-password', { token, password });
  }

  async changePassword(currentPassword: string, newPassword: string) {
    return this.post('/auth/change-password', { currentPassword, newPassword });
  }

  async getProfile() {
    return this.get<User>('/auth/profile');
  }

  async updateProfile(data: Partial<User>) {
    return this.patch<User>('/auth/profile', data);
  }

  // ============================================
  // BRANCHES
  // ============================================

  async getBranches() {
    return this.get<Branch[]>('/branches');
  }

  async getBranch(id: string) {
    return this.get<Branch>(`/branches/${id}`);
  }

  async createBranch(data: Partial<Branch>) {
    return this.post<Branch>('/branches', data);
  }

  async updateBranch(id: string, data: Partial<Branch>) {
    return this.patch<Branch>(`/branches/${id}`, data);
  }

  async deleteBranch(id: string) {
    return this.delete(`/branches/${id}`);
  }

  // ============================================
  // PRODUCTS & MENU
  // ============================================

  async getCategories(branchId: string, params?: { active?: boolean; parentId?: string }) {
    return this.get<Category[]>(`/branches/${branchId}/categories`, params);
  }

  async getCategory(branchId: string, id: string) {
    return this.get<Category>(`/branches/${branchId}/categories/${id}`);
  }

  async createCategory(branchId: string, data: Partial<Category>) {
    return this.post<Category>(`/branches/${branchId}/categories`, data);
  }

  async updateCategory(branchId: string, id: string, data: Partial<Category>) {
    return this.patch<Category>(`/branches/${branchId}/categories/${id}`, data);
  }

  async deleteCategory(branchId: string, id: string) {
    return this.delete(`/branches/${branchId}/categories/${id}`);
  }

  async getProducts(branchId: string, params?: ProductFilters) {
    return this.getPaginated<Product>(`/branches/${branchId}/products`, params);
  }

  async getProduct(branchId: string, id: string) {
    return this.get<Product>(`/branches/${branchId}/products/${id}`);
  }

  async createProduct(branchId: string, data: ProductForm) {
    return this.post<Product>(`/branches/${branchId}/products`, data);
  }

  async updateProduct(branchId: string, id: string, data: Partial<ProductForm>) {
    return this.patch<Product>(`/branches/${branchId}/products/${id}`, data);
  }

  async deleteProduct(branchId: string, id: string) {
    return this.delete(`/branches/${branchId}/products/${id}`);
  }

  async bulkUpdateProducts(branchId: string, ids: string[], data: Partial<Product>) {
    return this.patch<{ updated: number }>(`/branches/${branchId}/products/bulk`, { ids, data });
  }

  // ============================================
  // RECIPES & INVENTORY
  // ============================================

  async getRecipes(branchId: string) {
    return this.get<Recipe[]>(`/branches/${branchId}/recipes`);
  }

  async getRecipe(branchId: string, productId: string) {
    return this.get<Recipe>(`/branches/${branchId}/recipes/${productId}`);
  }

  async createRecipe(branchId: string, data: RecipeForm) {
    return this.post<Recipe>(`/branches/${branchId}/recipes`, data);
  }

  async updateRecipe(branchId: string, productId: string, data: Partial<RecipeForm>) {
    return this.patch<Recipe>(`/branches/${branchId}/recipes/${productId}`, data);
  }

  async getInventoryItems(branchId: string, params?: InventoryFilters) {
    return this.getPaginated<InventoryItem>(`/branches/${branchId}/inventory`, params);
  }

  async getInventoryItem(branchId: string, id: string) {
    return this.get<InventoryItem>(`/branches/${branchId}/inventory/${id}`);
  }

  async createInventoryItem(branchId: string, data: InventoryForm) {
    return this.post<InventoryItem>(`/branches/${branchId}/inventory`, data);
  }

  async updateInventoryItem(branchId: string, id: string, data: Partial<InventoryForm>) {
    return this.patch<InventoryItem>(`/branches/${branchId}/inventory/${id}`, data);
  }

  async adjustInventory(branchId: string, id: string, data: InventoryAdjustment) {
    return this.post<InventoryItem>(`/branches/${branchId}/inventory/${id}/adjust`, data);
  }

  async getInventoryLogs(branchId: string, params?: LogFilters) {
    return this.getPaginated<InventoryLog>(`/branches/${branchId}/inventory/logs`, params);
  }

  async getLowStockItems(branchId: string) {
    return this.get<InventoryItem[]>(`/branches/${branchId}/inventory/low-stock`);
  }

  async getSuppliers(branchId: string) {
    return this.get<Supplier[]>(`/branches/${branchId}/suppliers`);
  }

  async createSupplier(branchId: string, data: Partial<Supplier>) {
    return this.post<Supplier>(`/branches/${branchId}/suppliers`, data);
  }

  async getPurchaseOrders(branchId: string, params?: PaginationParams) {
    return this.getPaginated<PurchaseOrder>(`/branches/${branchId}/purchase-orders`, params);
  }

  async createPurchaseOrder(branchId: string, data: PurchaseOrderForm) {
    return this.post<PurchaseOrder>(`/branches/${branchId}/purchase-orders`, data);
  }

  async receivePurchaseOrder(branchId: string, id: string, items: ReceiveItem[]) {
    return this.post<PurchaseOrder>(`/branches/${branchId}/purchase-orders/${id}/receive`, { items });
  }

  // ============================================
  // ORDERS & POS
  // ============================================

  async getTables(branchId: string, params?: { status?: string }) {
    return this.get<Table[]>(`/branches/${branchId}/tables`, params);
  }

  async getTable(branchId: string, id: string) {
    return this.get<Table>(`/branches/${branchId}/tables/${id}`);
  }

  async createTable(branchId: string, data: Partial<Table>) {
    return this.post<Table>(`/branches/${branchId}/tables`, data);
  }

  async updateTable(branchId: string, id: string, data: Partial<Table>) {
    return this.patch<Table>(`/branches/${branchId}/tables/${id}`, data);
  }

  async updateTableStatus(branchId: string, id: string, status: Table['status']) {
    return this.patch<Table>(`/branches/${branchId}/tables/${id}/status`, { status });
  }

  async getOrders(branchId: string, params?: OrderFilters) {
    return this.getPaginated<Order>(`/branches/${branchId}/orders`, params);
  }

  async getOrder(branchId: string, id: string) {
    return this.get<Order>(`/branches/${branchId}/orders/${id}`);
  }

  async createOrder(branchId: string, data: OrderForm) {
    return this.post<Order>(`/branches/${branchId}/orders`, data);
  }

  async updateOrder(branchId: string, id: string, data: Partial<Order>) {
    return this.patch<Order>(`/branches/${branchId}/orders/${id}`, data);
  }

  async updateOrderStatus(branchId: string, id: string, status: OrderStatus) {
    return this.patch<Order>(`/branches/${branchId}/orders/${id}/status`, { status });
  }

  async addOrderItem(branchId: string, orderId: string, item: Omit<OrderItem, 'id' | 'orderId'>) {
    return this.post<OrderItem>(`/branches/${branchId}/orders/${orderId}/items`, item);
  }

  async updateOrderItem(branchId: string, orderId: string, itemId: string, data: Partial<OrderItem>) {
    return this.patch<OrderItem>(`/branches/${branchId}/orders/${orderId}/items/${itemId}`, data);
  }

  async removeOrderItem(branchId: string, orderId: string, itemId: string) {
    return this.delete(`/branches/${branchId}/orders/${orderId}/items/${itemId}`);
  }

  async applyDiscount(branchId: string, orderId: string, discount: Discount) {
    return this.post<Order>(`/branches/${branchId}/orders/${orderId}/discount`, discount);
  }

  async removeDiscount(branchId: string, orderId: string) {
    return this.delete(`/branches/${branchId}/orders/${orderId}/discount`);
  }

  async processPayment(branchId: string, orderId: string, payment: PaymentRequest) {
    return this.post<Payment>(`/branches/${branchId}/orders/${orderId}/payments`, payment);
  }

  async refundPayment(branchId: string, orderId: string, paymentId: string, amount: number, reason: string) {
    return this.post<Payment>(`/branches/${branchId}/orders/${orderId}/payments/${paymentId}/refund`, { amount, reason });
  }

  async printReceipt(branchId: string, orderId: string, type: 'CUSTOMER' | 'KITCHEN' | 'DUPLICATE') {
    return this.post<{ url: string }>(`/branches/${branchId}/orders/${orderId}/print`, { type });
  }

  // ============================================
  // KITCHEN
  // ============================================

  async getKitchenTickets(branchId: string, params?: KitchenFilters) {
    return this.getPaginated<KitchenTicket>(`/branches/${branchId}/kitchen/tickets`, params);
  }

  async getKitchenTicket(branchId: string, id: string) {
    return this.get<KitchenTicket>(`/branches/${branchId}/kitchen/tickets/${id}`);
  }

  async updateTicketStatus(branchId: string, id: string, status: KitchenTicket['status']) {
    return this.patch<KitchenTicket>(`/branches/${branchId}/kitchen/tickets/${id}/status`, { status });
  }

  async printKitchenTicket(branchId: string, id: string) {
    return this.post<{ url: string }>(`/branches/${branchId}/kitchen/tickets/${id}/print`);
  }

  async getKitchenStations(branchId: string) {
    return this.get<KitchenStation[]>(`/branches/${branchId}/kitchen/stations`);
  }

  async createKitchenStation(branchId: string, data: Partial<KitchenStation>) {
    return this.post<KitchenStation>(`/branches/${branchId}/kitchen/stations`, data);
  }

  // ============================================
  // DELIVERY
  // ============================================

  async getDeliveries(branchId: string, params?: DeliveryFilters) {
    return this.getPaginated<Delivery>(`/branches/${branchId}/deliveries`, params);
  }

  async getDelivery(branchId: string, id: string) {
    return this.get<Delivery>(`/branches/${branchId}/deliveries/${id}`);
  }

  async assignDriver(branchId: string, deliveryId: string, driverId: string) {
    return this.patch<Delivery>(`/branches/${branchId}/deliveries/${deliveryId}/assign`, { driverId });
  }

  async updateDeliveryStatus(branchId: string, id: string, status: Delivery['status']) {
    return this.patch<Delivery>(`/branches/${branchId}/deliveries/${id}/status`, { status });
  }

  async updateDeliveryLocation(branchId: string, deliveryId: string, location: { lat: number; lng: number }) {
    return this.post<DeliveryTracking>(`/branches/${branchId}/deliveries/${deliveryId}/tracking`, location);
  }

  async getDeliveryZones(branchId: string) {
    return this.get<DeliveryZone[]>(`/branches/${branchId}/delivery-zones`);
  }

  async createDeliveryZone(branchId: string, data: Partial<DeliveryZone>) {
    return this.post<DeliveryZone>(`/branches/${branchId}/delivery-zones`, data);
  }

  async calculateDeliveryFee(branchId: string, address: string) {
    return this.post<{ fee: number; zone: DeliveryZone | null }>(`/branches/${branchId}/delivery/calculate`, { address });
  }

  // ============================================
  // WHATSAPP
  // ============================================

  async getWhatsAppSession(branchId: string) {
    return this.get<WhatsAppSession>(`/branches/${branchId}/whatsapp/session`);
  }

  async connectWhatsApp(branchId: string, data: ConnectWhatsAppData) {
    return this.post<WhatsAppSession>(`/branches/${branchId}/whatsapp/connect`, data);
  }

  async disconnectWhatsApp(branchId: string) {
    return this.delete(`/branches/${branchId}/whatsapp/disconnect`);
  }

  async getWhatsAppConversations(branchId: string, params?: ConversationFilters) {
    return this.getPaginated<WhatsAppConversation>(`/branches/${branchId}/whatsapp/conversations`, params);
  }

  async getWhatsAppConversation(branchId: string, id: string) {
    return this.get<WhatsAppConversation>(`/branches/${branchId}/whatsapp/conversations/${id}`);
  }

  async sendWhatsAppMessage(branchId: string, conversationId: string, data: SendMessageData) {
    return this.post<WhatsAppMessage>(`/branches/${branchId}/whatsapp/conversations/${conversationId}/messages`, data);
  }

  async sendWhatsAppTemplate(branchId: string, conversationId: string, templateName: string, params: Record<string, string>) {
    return this.post<WhatsAppMessage>(`/branches/${branchId}/whatsapp/conversations/${conversationId}/template`, { templateName, params });
  }

  async getWhatsAppTemplates(branchId: string) {
    return this.get<WhatsAppTemplate[]>(`/branches/${branchId}/whatsapp/templates`);
  }

  async createWhatsAppTemplate(branchId: string, data: WhatsAppTemplateForm) {
    return this.post<WhatsAppTemplate>(`/branches/${branchId}/whatsapp/templates`, data);
  }

  // ============================================
  // RESERVATIONS
  // ============================================

  async getReservations(branchId: string, params?: ReservationFilters) {
    return this.getPaginated<Reservation>(`/branches/${branchId}/reservations`, params);
  }

  async getReservation(branchId: string, id: string) {
    return this.get<Reservation>(`/branches/${branchId}/reservations/${id}`);
  }

  async createReservation(branchId: string, data: ReservationForm) {
    return this.post<Reservation>(`/branches/${branchId}/reservations`, data);
  }

  async updateReservation(branchId: string, id: string, data: Partial<Reservation>) {
    return this.patch<Reservation>(`/branches/${branchId}/reservations/${id}`, data);
  }

  async updateReservationStatus(branchId: string, id: string, status: ReservationStatus) {
    return this.patch<Reservation>(`/branches/${branchId}/reservations/${id}/status`, { status });
  }

  async checkAvailability(branchId: string, data: AvailabilityCheck) {
    return this.post<{ available: boolean; tables: Table[] }>(`/branches/${branchId}/reservations/availability`, data);
  }

  // ============================================
  // CUSTOMERS
  // ============================================

  async getCustomers(branchId: string, params?: CustomerFilters) {
    return this.getPaginated<Customer>(`/branches/${branchId}/customers`, params);
  }

  async getCustomer(branchId: string, id: string) {
    return this.get<Customer>(`/branches/${branchId}/customers/${id}`);
  }

  async createCustomer(branchId: string, data: CustomerForm) {
    return this.post<Customer>(`/branches/${branchId}/customers`, data);
  }

  async updateCustomer(branchId: string, id: string, data: Partial<CustomerForm>) {
    return this.patch<Customer>(`/branches/${branchId}/customers/${id}`, data);
  }

  async searchCustomers(branchId: string, query: string) {
    return this.get<Customer[]>(`/branches/${branchId}/customers/search`, { q: query });
  }

  async getCustomerLoyalty(branchId: string, customerId: string) {
    return this.get<{ points: number; tier: string; transactions: LoyaltyTransaction[] }>(`/branches/${branchId}/customers/${customerId}/loyalty`);
  }

  async adjustLoyaltyPoints(branchId: string, customerId: string, data: LoyaltyAdjustment) {
    return this.post<LoyaltyTransaction>(`/branches/${branchId}/customers/${customerId}/loyalty/adjust`, data);
  }

  // ============================================
  // STAFF
  // ============================================

  async getStaff(branchId: string, params?: StaffFilters) {
    return this.getPaginated<Staff>(`/branches/${branchId}/staff`, params);
  }

  async getStaffMember(branchId: string, id: string) {
    return this.get<Staff>(`/branches/${branchId}/staff/${id}`);
  }

  async createStaff(branchId: string, data: StaffForm) {
    return this.post<Staff>(`/branches/${branchId}/staff`, data);
  }

  async updateStaff(branchId: string, id: string, data: Partial<StaffForm>) {
    return this.patch<Staff>(`/branches/${branchId}/staff/${id}`, data);
  }

  async getShifts(branchId: string, params?: ShiftFilters) {
    return this.getPaginated<Shift>(`/branches/${branchId}/shifts`, params);
  }

  async createShift(branchId: string, data: Partial<Shift>) {
    return this.post<Shift>(`/branches/${branchId}/shifts`, data);
  }

  async checkIn(branchId: string, shiftId: string, location?: { lat: number; lng: number }) {
    return this.post<Attendance>(`/branches/${branchId}/attendance/check-in`, { shiftId, location });
  }

  async checkOut(branchId: string, attendanceId: string, location?: { lat: number; lng: number }) {
    return this.patch<Attendance>(`/branches/${branchId}/attendance/${attendanceId}/check-out`, { location });
  }

  async getAttendance(branchId: string, params?: AttendanceFilters) {
    return this.getPaginated<Attendance>(`/branches/${branchId}/attendance`, params);
  }

  // ============================================
  // ANALYTICS
  // ============================================

  async getDailySummary(branchId: string, params?: DateRangeParams) {
    return this.getPaginated<DailySummary>(`/branches/${branchId}/analytics/daily`, params);
  }

  async getHourlySummary(branchId: string, params?: DateRangeParams) {
    return this.getPaginated<HourlySummary>(`/branches/${branchId}/analytics/hourly`, params);
  }

  async getProductSales(branchId: string, params?: DateRangeParams & { categoryId?: string }) {
    return this.getPaginated<ProductSalesSummary>(`/branches/${branchId}/analytics/products`, params);
  }

  async getCategorySales(branchId: string, params?: DateRangeParams) {
    return this.getPaginated<CategorySalesSummary>(`/branches/${branchId}/analytics/categories`, params);
  }

  async getTopProducts(branchId: string, params?: { limit?: number; dateRange?: DateRange }) {
    return this.get<ProductSalesSummary[]>(`/branches/${branchId}/analytics/top-products`, params);
  }

  async getRevenueReport(branchId: string, params?: DateRangeParams) {
    return this.get<RevenueReport>(`/branches/${branchId}/analytics/revenue`, params);
  }

  // ============================================
  // EXPENSES
  // ============================================

  async getExpenses(branchId: string, params?: ExpenseFilters) {
    return this.getPaginated<Expense>(`/branches/${branchId}/expenses`, params);
  }

  async createExpense(branchId: string, data: ExpenseForm) {
    return this.post<Expense>(`/branches/${branchId}/expenses`, data);
  }

  async getExpenseCategories(branchId: string) {
    return this.get<ExpenseCategory[]>(`/branches/${branchId}/expense-categories`);
  }

  // ============================================
  // ZATCA
  // ============================================

  async getZatcaInvoices(branchId: string, params?: ZatcaFilters) {
    return this.getPaginated<ZatcaInvoice>(`/branches/${branchId}/zatca/invoices`, params);
  }

  async generateZatcaInvoice(branchId: string, orderId: string) {
    return this.post<ZatcaInvoice>(`/branches/${branchId}/zatca/invoices`, { orderId });
  }

  async signZatcaInvoice(branchId: string, invoiceId: string) {
    return this.post<ZatcaInvoice>(`/branches/${branchId}/zatca/invoices/${invoiceId}/sign`);
  }

  async submitZatcaInvoice(branchId: string, invoiceId: string) {
    return this.post<ZatcaInvoice>(`/branches/${branchId}/zatca/invoices/${invoiceId}/submit`);
  }

  async getZatcaCertificate(branchId: string) {
    return this.get<ZatcaCertificate>(`/branches/${branchId}/zatca/certificate`);
  }

  async requestZatcaCertificate(branchId: string) {
    return this.post<ZatcaCertificate>(`/branches/${branchId}/zatca/certificate/request`);
  }

  // ============================================
  // NOTIFICATIONS
  // ============================================

  async getNotifications(params?: NotificationFilters) {
    return this.getPaginated<Notification>(`/notifications`, params);
  }

  async markNotificationRead(id: string) {
    return this.patch<Notification>(`/notifications/${id}/read`);
  }

  async markAllNotificationsRead() {
    return this.patch<{ count: number }>(`/notifications/read-all`);
  }

  // ============================================
  // SETTINGS
  // ============================================

  async getSettings(branchId: string, category?: string) {
    return this.get<Setting[]>(`/branches/${branchId}/settings`, { category });
  }

  async updateSetting(branchId: string, key: string, value: unknown) {
    return this.patch<Setting>(`/branches/${branchId}/settings/${key}`, { value });
  }

  async getAuditLogs(branchId: string, params?: AuditLogFilters) {
    return this.getPaginated<AuditLog>(`/branches/${branchId}/audit-logs`, params);
  }

  // ============================================
  // FILES
  // ============================================

  async uploadFile(branchId: string, file: File, folder: string) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', folder);
    return this.upload<{ url: string; path: string }>(`/branches/${branchId}/files/upload`, formData);
  }

  async deleteFile(branchId: string, path: string) {
    return this.delete(`/branches/${branchId}/files`, { data: { path } });
  }
}

// ============================================
// EXPORTS
// ============================================

export const api = new ApiClient();

// Types for API methods
import type {
  User, Branch, Category, Product, ProductForm, ProductFilters,
  Recipe, RecipeForm, InventoryItem, InventoryForm, InventoryFilters,
  InventoryAdjustment, InventoryLog, LogFilters, Supplier,
  PurchaseOrder, PurchaseOrderForm, ReceiveItem,
  Table, Order, OrderForm, OrderFilters, OrderItem, Discount,
  PaymentRequest, Payment, KitchenTicket, KitchenFilters,
  KitchenStation, Delivery, DeliveryFilters, DeliveryZone,
  WhatsAppSession, ConnectWhatsAppData, WhatsAppConversation,
  ConversationFilters, WhatsAppMessage, SendMessageData,
  WhatsAppTemplate, WhatsAppTemplateForm, Reservation, ReservationForm,
  ReservationFilters, AvailabilityCheck, Customer, CustomerForm,
  CustomerFilters, LoyaltyAdjustment, Staff, StaffForm, StaffFilters,
  Shift, ShiftFilters, Attendance, AttendanceFilters,
  DateRangeParams, DateRange, Expense, ExpenseForm, ExpenseFilters,
  ExpenseCategory, ZatcaInvoice, ZatcaFilters, ZatcaCertificate,
  Notification, NotificationFilters, Setting, AuditLog, AuditLogFilters,
  RevenueReport
} from '@/types';