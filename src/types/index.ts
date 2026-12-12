// ============================================
// CORE TYPES
// ============================================

export type UserRole =
  | 'OWNER'
  | 'ADMIN'
  | 'MANAGER'
  | 'CASHIER'
  | 'KITCHEN'
  | 'WAITER'
  | 'DELIVERY'
  | 'ACCOUNTANT';

export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PREPARING'
  | 'READY'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'REFUNDED';

export type OrderType =
  | 'DINE_IN'
  | 'TAKEAWAY'
  | 'DELIVERY'
  | 'ONLINE'
  | 'WHATSAPP';

export type PaymentMethod =
  | 'CASH'
  | 'CARD'
  | 'MEDEE'
  | 'APPLE_PAY'
  | 'STC_PAY'
  | 'URPAY'
  | 'TABBY'
  | 'TAMARA';

export type PaymentStatus =
  | 'PENDING'
  | 'PAID'
  | 'PARTIAL'
  | 'REFUNDED'
  | 'FAILED';

export type InventoryUnit =
  | 'KG'
  | 'G'
  | 'L'
  | 'ML'
  | 'PCS'
  | 'BOX'
  | 'PACK';

export type RecipeUnit =
  | 'KG'
  | 'G'
  | 'L'
  | 'ML'
  | 'PCS';

export type ReservationStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'SEATED'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'NO_SHOW';

export type BranchStatus =
  | 'ACTIVE'
  | 'INACTIVE'
  | 'MAINTENANCE';

export type ZatcaInvoiceType =
  | 'STANDARD'
  | 'SIMPLIFIED';

export type ZatcaInvoiceStatus =
  | 'DRAFT'
  | 'SIGNED'
  | 'REPORTED'
  | 'CLEARED'
  | 'REJECTED';

export type NotificationType =
  | 'ORDER_NEW'
  | 'ORDER_READY'
  | 'ORDER_DELIVERED'
  | 'INVENTORY_LOW'
  | 'RESERVATION_NEW'
  | 'RESERVATION_REMINDER'
  | 'PAYMENT_RECEIVED'
  | 'SYSTEM_ALERT';

// ============================================
// USER & AUTH
// ============================================

export interface User {
  id: string;
  email: string;
  phone?: string;
  name: string;
  avatar?: string;
  role: UserRole;
  isActive: boolean;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  branchId?: string;
  branch?: Branch;
}

export interface Session {
  id: string;
  userId: string;
  token: string;
  expiresAt: Date;
  createdAt: Date;
  ipAddress?: string;
  userAgent?: string;
}

export interface AuthState {
  user: User | null;
  session: Session | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// ============================================
// BRANCH
// ============================================

export interface Branch {
  id: string;
  name: string;
  nameEn?: string;
  code: string;
  address: string;
  city: string;
  phone: string;
  email?: string;
  timezone: string;
  currency: string;
  vatNumber?: string;
  vatRegistered: boolean;
  status: BranchStatus;
  isMain: boolean;
  settings: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================
// MENU & PRODUCTS
// ============================================

export interface Category {
  id: string;
  branchId: string;
  name: string;
  nameEn?: string;
  description?: string;
  image?: string;
  displayOrder: number;
  isActive: boolean;
  parentId?: string;
  parent?: Category;
  children?: Category[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductVariant {
  id: string;
  productId: string;
  name: string;
  nameEn?: string;
  priceAdjust: number;
  isDefault: boolean;
  displayOrder: number;
  isActive: boolean;
}

export interface ModifierOption {
  id: string;
  modifierId: string;
  name: string;
  nameEn?: string;
  priceAdjust: number;
  isDefault: boolean;
  displayOrder: number;
  isActive: boolean;
}

export interface ProductModifier {
  id: string;
  productId: string;
  name: string;
  nameEn?: string;
  type: 'SINGLE' | 'MULTIPLE';
  required: boolean;
  minSelect: number;
  maxSelect: number;
  displayOrder: number;
  isActive: boolean;
  options: ModifierOption[];
}

export interface Product {
  id: string;
  branchId: string;
  categoryId?: string;
  category?: Category;
  sku?: string;
  name: string;
  nameEn?: string;
  description?: string;
  descriptionEn?: string;
  image?: string;
  images: string[];
  basePrice: number;
  salePrice?: number;
  costPrice?: number;
  taxRate: number;
  calories?: number;
  allergens: string[];
  dietaryTags: string[];
  prepTimeMinutes: number;
  isActive: boolean;
  isAvailable: boolean;
  trackInventory: boolean;
  minStockAlert?: number;
  displayOrder: number;
  posDisplayOrder: number;
  kitchenDisplayOrder: number;
  variants: ProductVariant[];
  modifiers: ProductModifier[];
  recipe?: Recipe;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================
// RECIPES & INVENTORY
// ============================================

export interface RecipeIngredient {
  id: string;
  recipeId: string;
  inventoryItemId: string;
  inventoryItem: InventoryItem;
  quantity: number;
  unit: RecipeUnit;
  notes?: string;
  displayOrder: number;
}

export interface Recipe {
  id: string;
  branchId: string;
  productId: string;
  product: Product;
  createdById: string;
  yieldQuantity: number;
  yieldUnit: RecipeUnit;
  instructions?: string;
  costPerServing: number;
  version: number;
  isActive: boolean;
  ingredients: RecipeIngredient[];
  createdAt: Date;
  updatedAt: Date;
}

export interface InventoryItem {
  id: string;
  branchId: string;
  productId?: string;
  product?: Product;
  sku?: string;
  name: string;
  nameEn?: string;
  unit: InventoryUnit;
  currentStock: number;
  minStock: number;
  maxStock?: number;
  reorderPoint?: number;
  reorderQuantity?: number;
  costPerUnit: number;
  averageCost: number;
  lastCountedAt?: Date;
  supplierId?: string;
  supplier?: Supplier;
  location?: string;
  barcode?: string;
  isTracked: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface InventoryLog {
  id: string;
  branchId: string;
  inventoryItemId: string;
  inventoryItem: InventoryItem;
  userId: string;
  user: User;
  type: 'IN' | 'OUT' | 'ADJUSTMENT' | 'WASTE' | 'TRANSFER' | 'COUNT';
  quantity: number;
  previousStock: number;
  newStock: number;
  unitCost?: number;
  totalCost?: number;
  referenceId?: string;
  referenceType?: string;
  notes?: string;
  createdAt: Date;
}

export interface Supplier {
  id: string;
  branchId: string;
  name: string;
  contactName?: string;
  phone?: string;
  email?: string;
  address?: string;
  taxNumber?: string;
  paymentTerms: number;
  isActive: boolean;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PurchaseOrder {
  id: string;
  branchId: string;
  supplierId: string;
  supplier: Supplier;
  poNumber: string;
  status: 'DRAFT' | 'SENT' | 'CONFIRMED' | 'PARTIAL' | 'RECEIVED' | 'CANCELLED';
  orderDate: Date;
  expectedDate?: Date;
  receivedDate?: Date;
  subtotal: number;
  taxAmount: number;
  discount: number;
  total: number;
  notes?: string;
  createdById: string;
  createdAt: Date;
  updatedAt: Date;
  items: PurchaseOrderItem[];
}

export interface PurchaseOrderItem {
  id: string;
  purchaseOrderId: string;
  inventoryItemId: string;
  inventoryItem: InventoryItem;
  quantityOrdered: number;
  quantityReceived: number;
  unitCost: number;
  totalCost: number;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================
// ORDERS & POS
// ============================================

export interface Table {
  id: string;
  branchId: string;
  number: string;
  name?: string;
  capacity: number;
  shape: 'RECTANGLE' | 'ROUND' | 'SQUARE';
  x: number;
  y: number;
  width: number;
  height: number;
  status: 'AVAILABLE' | 'OCCUPIED' | 'RESERVED' | 'BLOCKED';
  qrCode?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  product: Product;
  variantId?: string;
  variant?: ProductVariant;
  name: string;
  nameEn?: string;
  basePrice: number;
  salePrice?: number;
  quantity: number;
  unit: string;
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  modifiers: OrderItemModifier[];
  notes?: string;
  kitchenStatus: 'PENDING' | 'PREPARING' | 'READY' | 'SERVED';
  preparedAt?: Date;
  servedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItemModifier {
  modifierId: string;
  modifierName: string;
  optionId: string;
  optionName: string;
  priceAdjust: number;
}

export interface Payment {
  id: string;
  orderId: string;
  method: PaymentMethod;
  amount: number;
  reference?: string;
  cardLastFour?: string;
  cardBrand?: string;
  status: PaymentStatus;
  processedAt: Date;
  createdAt: Date;
}

export interface Order {
  id: string;
  branchId: string;
  orderNumber: string;
  posDeviceId?: string;
  tableId?: string;
  table?: Table;
  customerId?: string;
  customer?: Customer;
  createdById: string;
  createdBy: User;
  assigneeId?: string;
  assignee?: User;
  type: OrderType;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  subtotal: number;
  discountAmount: number;
  discountReason?: string;
  taxAmount: number;
  serviceCharge: number;
  deliveryFee: number;
  total: number;
  paidAmount: number;
  changeAmount: number;
  notes?: string;
  kitchenNotes?: string;
  source: string;
  sourceOrderId?: string;
  estimatedReadyAt?: Date;
  readyAt?: Date;
  deliveredAt?: Date;
  cancelledAt?: Date;
  cancelReason?: string;
  items: OrderItem[];
  payments: Payment[];
  kitchenTickets: KitchenTicket[];
  delivery?: Delivery;
  zatcaInvoice?: ZatcaInvoice;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================
// KITCHEN
// ============================================

export interface KitchenTicket {
  id: string;
  orderId: string;
  order: Order;
  ticketNumber: string;
  status: 'NEW' | 'IN_PROGRESS' | 'READY' | 'SERVED' | 'VOIDED';
  priority: number;
  printedAt?: Date;
  startedAt?: Date;
  completedAt?: Date;
  items: KitchenTicketItem[];
  createdAt: Date;
  updatedAt: Date;
}

export interface KitchenTicketItem {
  orderItemId: string;
  name: string;
  quantity: number;
  modifiers: OrderItemModifier[];
  notes?: string;
  status: 'PENDING' | 'PREPARING' | 'READY' | 'SERVED';
}

export interface KitchenStation {
  id: string;
  branchId: string;
  name: string;
  nameEn?: string;
  description?: string;
  displayOrder: number;
  isActive: boolean;
  printerId?: string;
  soundEnabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================
// DELIVERY
// ============================================

export interface Delivery {
  id: string;
  orderId: string;
  order: Order;
  driverId?: string;
  driver?: User;
  status: 'ASSIGNED' | 'PICKED_UP' | 'IN_TRANSIT' | 'DELIVERED' | 'FAILED' | 'RETURNED';
  pickupAddress: string;
  deliveryAddress: string;
  pickupLat?: number;
  pickupLng?: number;
  deliveryLat?: number;
  deliveryLng?: number;
  distanceKm?: number;
  estimatedTime?: number;
  actualTime?: number;
  fee: number;
  tip: number;
  notes?: string;
  proofImage?: string;
  signatureImage?: string;
  assignedAt?: Date;
  pickedUpAt?: Date;
  deliveredAt?: Date;
  tracking: DeliveryTracking[];
  createdAt: Date;
  updatedAt: Date;
}

export interface DeliveryTracking {
  id: string;
  deliveryId: string;
  lat: number;
  lng: number;
  accuracy?: number;
  speed?: number;
  heading?: number;
  timestamp: Date;
}

export interface DeliveryZone {
  id: string;
  branchId: string;
  name: string;
  polygon: GeoJSON.Polygon;
  fee: number;
  minOrder?: number;
  maxDistance?: number;
  estimatedTime: number;
  isActive: boolean;
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================
// WHATSAPP
// ============================================

export interface WhatsAppSession {
  id: string;
  branchId: string;
  phoneNumber: string;
  businessName: string;
  accessToken: string;
  phoneNumberId: string;
  webhookUrl?: string;
  verifyToken?: string;
  isActive: boolean;
  settings: Record<string, unknown>;
  lastConnected?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface WhatsAppConversation {
  id: string;
  sessionId: string;
  customerPhone: string;
  customerName?: string;
  customerId?: string;
  status: 'ACTIVE' | 'WAITING' | 'CLOSED' | 'BLOCKED';
  context: Record<string, unknown>;
  lastMessageAt?: Date;
  assignedAgentId?: string;
  assignedAgent?: User;
  createdAt: Date;
  updatedAt: Date;
}

export interface WhatsAppMessage {
  id: string;
  conversationId: string;
  messageId: string;
  direction: 'INBOUND' | 'OUTBOUND';
  type: 'TEXT' | 'IMAGE' | 'DOCUMENT' | 'AUDIO' | 'VIDEO' | 'LOCATION' | 'CONTACT' | 'BUTTON' | 'LIST' | 'TEMPLATE';
  content: string;
  mediaUrl?: string;
  mediaMimeType?: string;
  mediaSize?: number;
  status: 'SENT' | 'DELIVERED' | 'READ' | 'FAILED';
  errorMessage?: string;
  buttons?: WhatsAppButton[];
  templateName?: string;
  templateParams?: Record<string, string>;
  sentAt?: Date;
  deliveredAt?: Date;
  readAt?: Date;
  createdAt: Date;
}

export interface WhatsAppButton {
  id: string;
  type: 'REPLY' | 'URL' | 'CALL' | 'FLOW';
  title: string;
  payload?: string;
  url?: string;
  phoneNumber?: string;
  flowId?: string;
}

export interface WhatsAppTemplate {
  id: string;
  branchId: string;
  name: string;
  category: 'MARKETING' | 'UTILITY' | 'AUTHENTICATION';
  language: string;
  header?: WhatsAppTemplateHeader;
  body: string;
  footer?: string;
  buttons?: WhatsAppTemplateButton[];
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  whatsappId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface WhatsAppTemplateHeader {
  type: 'TEXT' | 'IMAGE' | 'VIDEO' | 'DOCUMENT' | 'LOCATION';
  text?: string;
  mediaUrl?: string;
}

export interface WhatsAppTemplateButton {
  type: 'QUICK_REPLY' | 'URL' | 'PHONE_NUMBER' | 'FLOW';
  text: string;
  url?: string;
  phoneNumber?: string;
  flowId?: string;
}

// ============================================
// RESERVATIONS
// ============================================

export interface Reservation {
  id: string;
  branchId: string;
  tableId?: string;
  table?: Table;
  customerId?: string;
  customer?: Customer;
  reservationNumber: string;
  guestName: string;
  guestPhone: string;
  guestEmail?: string;
  partySize: number;
  reservationDate: Date;
  reservationTime: string; // HH:mm
  durationMinutes: number;
  status: ReservationStatus;
  source: 'WALK_IN' | 'PHONE' | 'ONLINE' | 'WHATSAPP';
  specialRequests?: string;
  notes?: string;
  confirmedAt?: Date;
  seatedAt?: Date;
  completedAt?: Date;
  cancelledAt?: Date;
  cancelReason?: string;
  reminderSent: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================
// CUSTOMERS & LOYALTY
// ============================================

export interface Customer {
  id: string;
  branchId: string;
  customerCode: string;
  name: string;
  nameEn?: string;
  phone?: string;
  email?: string;
  dateOfBirth?: Date;
  gender?: 'MALE' | 'FEMALE' | 'OTHER';
  nationality?: string;
  idNumber?: string;
  address?: string;
  city?: string;
  preferences: Record<string, unknown>;
  allergies: string[];
  dietaryRestrictions: string[];
  totalOrders: number;
  totalSpent: number;
  averageOrderValue: number;
  lastOrderAt?: Date;
  loyaltyPoints: number;
  loyaltyTier: 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM' | 'DIAMOND';
  isActive: boolean;
  marketingOptIn: boolean;
  whatsappOptIn: boolean;
  smsOptIn: boolean;
  emailOptIn: boolean;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface LoyaltyTransaction {
  id: string;
  branchId: string;
  customerId: string;
  customer: Customer;
  orderId?: string;
  type: 'EARN' | 'REDEEM' | 'EXPIRE' | 'ADJUST' | 'BONUS';
  points: number;
  balance: number;
  description?: string;
  expiresAt?: Date;
  createdAt: Date;
}

// ============================================
// STAFF & SHIFTS
// ============================================

export interface Staff {
  id: string;
  branchId: string;
  userId: string;
  user: User;
  employeeCode: string;
  position: string;
  hireDate: Date;
  salary?: number;
  salaryType: 'MONTHLY' | 'HOURLY' | 'DAILY';
  bankAccount?: string;
  iban?: string;
  emergencyContact?: string;
  emergencyPhone?: string;
  documents: string[];
  isActive: boolean;
  terminatedAt?: Date;
  terminationReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Shift {
  id: string;
  branchId: string;
  staffId: string;
  staff: Staff;
  startTime: Date;
  endTime?: Date;
  breakMinutes: number;
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Attendance {
  id: string;
  branchId: string;
  staffId: string;
  staff: Staff;
  shiftId?: string;
  shift?: Shift;
  checkInAt: Date;
  checkOutAt?: Date;
  checkInLat?: number;
  checkInLng?: number;
  checkOutLat?: number;
  checkOutLng?: number;
  status: 'PRESENT' | 'LATE' | 'ABSENT' | 'HALF_DAY';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================
// ANALYTICS
// ============================================

export interface DailySummary {
  id: string;
  branchId: string;
  date: Date;
  totalOrders: number;
  totalRevenue: number;
  totalItems: number;
  avgOrderValue: number;
  dineInOrders: number;
  dineInRevenue: number;
  takeawayOrders: number;
  takeawayRevenue: number;
  deliveryOrders: number;
  deliveryRevenue: number;
  onlineOrders: number;
  onlineRevenue: number;
  cashPayments: number;
  cardPayments: number;
  digitalPayments: number;
  newCustomers: number;
  returningCustomers: number;
  totalDiscounts: number;
  totalRefunds: number;
  totalTax: number;
}

export interface HourlySummary {
  id: string;
  branchId: string;
  date: Date;
  hour: number;
  ordersCount: number;
  revenue: number;
  itemsCount: number;
  avgOrderValue: number;
}

export interface ProductSalesSummary {
  id: string;
  branchId: string;
  productId: string;
  product: Product;
  date: Date;
  quantitySold: number;
  revenue: number;
  ordersCount: number;
}

export interface CategorySalesSummary {
  id: string;
  branchId: string;
  categoryId: string;
  category: Category;
  date: Date;
  quantitySold: number;
  revenue: number;
  ordersCount: number;
}

// ============================================
// EXPENSES
// ============================================

export interface Expense {
  id: string;
  branchId: string;
  category: string;
  subcategory?: string;
  amount: number;
  vatAmount: number;
  description?: string;
  receiptUrl?: string;
  expenseDate: Date;
  paidById?: string;
  paidBy?: User;
  status: 'PAID' | 'PENDING' | 'CANCELLED';
  createdAt: Date;
  updatedAt: Date;
}

export interface ExpenseCategory {
  id: string;
  branchId: string;
  name: string;
  nameEn?: string;
  code: string;
  parentId?: string;
  parent?: ExpenseCategory;
  children?: ExpenseCategory[];
  budget?: number;
  isActive: boolean;
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================
// ZATCA
// ============================================

export interface ZatcaInvoice {
  id: string;
  branchId: string;
  orderId: string;
  order: Order;
  invoiceNumber: string;
  invoiceType: ZatcaInvoiceType;
  status: ZatcaInvoiceStatus;
  uuid: string;
  hash?: string;
  qrCode?: string;
  xmlContent?: string;
  signedXml?: string;
  clearanceXml?: string;
  piih?: string;
  icv?: string;
  errorCode?: string;
  errorMessage?: string;
  submittedAt?: Date;
  clearedAt?: Date;
  rejectedAt?: Date;
  retryCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ZatcaCertificate {
  id: string;
  branchId: string;
  csr: string;
  privateKey: string;
  certificate?: string;
  publicKey?: string;
  otp?: string;
  secret?: string;
  status: 'PENDING' | 'ACTIVE' | 'EXPIRED' | 'REVOKED';
  expiresAt?: Date;
  renewedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================
// NOTIFICATIONS
// ============================================

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  data: Record<string, unknown>;
  isRead: boolean;
  readAt?: Date;
  createdAt: Date;
}

// ============================================
// SETTINGS
// ============================================

export interface Setting {
  id: string;
  branchId: string;
  key: string;
  value: Record<string, unknown>;
  description?: string;
  category: 'GENERAL' | 'POS' | 'KITCHEN' | 'INVENTORY' | 'DELIVERY' | 'WHATSAPP' | 'RESERVATIONS' | 'LOYALTY' | 'ZATCA' | 'APPEARANCE' | 'NOTIFICATIONS';
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuditLog {
  id: string;
  branchId: string;
  userId?: string;
  user?: User;
  action: string;
  entityType: string;
  entityId: string;
  oldValues?: Record<string, unknown>;
  newValues?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
  createdAt: Date;
}

// ============================================
// API RESPONSES
// ============================================

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
  };
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// ============================================
// FORM TYPES
// ============================================

export interface LoginForm {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface SignupForm {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  branchName: string;
  branchCode: string;
  acceptTerms: boolean;
}

export interface ProductForm {
  categoryId?: string;
  name: string;
  nameEn?: string;
  description?: string;
  descriptionEn?: string;
  basePrice: number;
  salePrice?: number;
  costPrice?: number;
  taxRate: number;
  calories?: number;
  allergens: string[];
  dietaryTags: string[];
  prepTimeMinutes: number;
  trackInventory: boolean;
  minStockAlert?: number;
  variants: Omit<ProductVariant, 'id' | 'productId'>[];
  modifiers: Omit<ProductModifier, 'id' | 'productId'>[];
}

export interface OrderForm {
  type: OrderType;
  tableId?: string;
  customerId?: string;
  items: Omit<OrderItem, 'id' | 'orderId' | 'createdAt' | 'updatedAt'>[];
  discountAmount?: number;
  discountReason?: string;
  serviceCharge?: number;
  deliveryFee?: number;
  notes?: string;
  kitchenNotes?: string;
  source?: string;
  sourceOrderId?: string;
}

export interface InventoryForm {
  name: string;
  nameEn?: string;
  unit: InventoryUnit;
  currentStock: number;
  minStock: number;
  maxStock?: number;
  reorderPoint?: number;
  reorderQuantity?: number;
  costPerUnit: number;
  supplierId?: string;
  location?: string;
  barcode?: string;
  isTracked: boolean;
}

export interface CustomerForm {
  name: string;
  nameEn?: string;
  phone?: string;
  email?: string;
  dateOfBirth?: Date;
  gender?: 'MALE' | 'FEMALE' | 'OTHER';
  nationality?: string;
  idNumber?: string;
  address?: string;
  city?: string;
  allergies: string[];
  dietaryRestrictions: string[];
  marketingOptIn: boolean;
  whatsappOptIn: boolean;
  smsOptIn: boolean;
  emailOptIn: boolean;
  notes?: string;
}

export interface ReservationForm {
  tableId?: string;
  customerId?: string;
  guestName: string;
  guestPhone: string;
  guestEmail?: string;
  partySize: number;
  reservationDate: Date;
  reservationTime: string;
  durationMinutes: number;
  source: 'WALK_IN' | 'PHONE' | 'ONLINE' | 'WHATSAPP';
  specialRequests?: string;
  notes?: string;
}

export interface StaffForm {
  userId: string;
  employeeCode: string;
  position: string;
  hireDate: Date;
  salary?: number;
  salaryType: 'MONTHLY' | 'HOURLY' | 'DAILY';
  bankAccount?: string;
  iban?: string;
  emergencyContact?: string;
  emergencyPhone?: string;
}

// ============================================
// UI STATE
// ============================================

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info' | 'loading';
  title: string;
  message?: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export interface Modal {
  id: string;
  isOpen: boolean;
  title?: string;
  content: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  onClose?: () => void;
}

export interface Drawer {
  id: string;
  isOpen: boolean;
  title?: string;
  content: React.ReactNode;
  position?: 'left' | 'right' | 'bottom';
  size?: 'sm' | 'md' | 'lg' | 'full';
  onClose?: () => void;
}

export interface ConfirmDialog {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText: string;
  cancelText: string;
  variant: 'danger' | 'primary' | 'secondary';
  onConfirm: () => void;
  onCancel: () => void;
}

// ============================================
// POS STATE
// ============================================

export interface PosState {
  currentOrder: Order | null;
  cart: CartItem[];
  selectedTable?: Table;
  selectedCustomer?: Customer;
  appliedDiscount: Discount | null;
  paymentMethod: PaymentMethod | null;
  isProcessing: boolean;
}

export interface CartItem {
  product: Product;
  variant?: ProductVariant;
  quantity: number;
  modifiers: OrderItemModifier[];
  notes?: string;
  subtotal: number;
}

export interface Discount {
  id: string;
  type: 'PERCENTAGE' | 'FIXED' | 'BUY_X_GET_Y';
  value: number;
  label: string;
  maxAmount?: number;
  minOrderAmount?: number;
  applicableProducts?: string[];
  applicableCategories?: string[];
}

// ============================================
// KITCHEN STATE
// ============================================

export interface KitchenState {
  tickets: KitchenTicket[];
  stations: KitchenStation[];
  selectedStation?: KitchenStation;
  filters: KitchenFilters;
  soundEnabled: boolean;
  autoPrint: boolean;
}

export interface KitchenFilters {
  status?: KitchenTicket['status'][];
  stationId?: string;
  dateRange?: { start: Date; end: Date };
  search?: string;
}

// ============================================
// REAL-TIME EVENTS
// ============================================

export interface SocketEvents {
  'order:new': (order: Order) => void;
  'order:update': (order: Order) => void;
  'order:status': (orderId: string, status: OrderStatus) => void;
  'kitchen:ticket': (ticket: KitchenTicket) => void;
  'kitchen:ticket-update': (ticket: KitchenTicket) => void;
  'delivery:update': (delivery: Delivery) => void;
  'delivery:tracking': (tracking: DeliveryTracking) => void;
  'inventory:low': (item: InventoryItem) => void;
  'reservation:new': (reservation: Reservation) => void;
  'reservation:update': (reservation: Reservation) => void;
  'notification:new': (notification: Notification) => void;
  'pos:sync': (data: PosSyncData) => void;
}

export interface PosSyncData {
  type: 'ORDER_CREATED' | 'ORDER_UPDATED' | 'PAYMENT_RECEIVED' | 'INVENTORY_CHANGED';
  payload: unknown;
  timestamp: Date;
}