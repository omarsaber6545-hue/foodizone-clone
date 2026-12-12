// Jest setup file
import '@testing-library/jest-dom';

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: jest.fn(),
      replace: jest.fn(),
      prefetch: jest.fn(),
      back: jest.fn(),
    };
  },
  usePathname() {
    return '/';
  },
  useSearchParams() {
    return new URLSearchParams();
  },
}));

// Mock next-auth
jest.mock('next-auth/react', () => ({
  useSession() {
    return {
      data: null,
      status: 'unauthenticated',
    };
  },
  signIn: jest.fn(),
  signOut: jest.fn(),
}));

// Mock zustand stores
jest.mock('@/store/authStore', () => ({
  useAuthStore: () => ({
    user: null,
    isAuthenticated: false,
    login: jest.fn(),
    logout: jest.fn(),
    hasRole: jest.fn(() => false),
    hasPermission: jest.fn(() => false),
  }),
}));

jest.mock('@/store/posStore', () => ({
  usePosStore: () => ({
    cart: [],
    addToCart: jest.fn(),
    removeFromCart: jest.fn(),
    clearCart: jest.fn(),
    selectedTable: null,
    setSelectedTable: jest.fn(),
    selectedCustomer: null,
    setSelectedCustomer: jest.fn(),
    appliedDiscount: null,
    applyDiscount: jest.fn(),
    removeDiscount: jest.fn(),
    paymentMethod: null,
    setPaymentMethod: jest.fn(),
    orderType: 'DINE_IN',
    setOrderType: jest.fn(),
    getSubtotal: jest.fn(() => 0),
    getDiscountAmount: jest.fn(() => 0),
    getTaxAmount: jest.fn(() => 0),
    getServiceCharge: jest.fn(() => 0),
    getDeliveryFee: jest.fn(() => 0),
    getGrandTotal: jest.fn(() => 0),
    canCheckout: jest.fn(() => false),
  }),
}));

// Mock lucide-react icons
jest.mock('lucide-react', () => {
  const icons = {
    Menu: 'Menu',
    X: 'X',
    ChevronDown: 'ChevronDown',
    ChevronRight: 'ChevronRight',
    ShoppingCart: 'ShoppingCart',
    CreditCard: 'CreditCard',
    Users: 'Users',
    Package: 'Package',
    Truck: 'Truck',
    MessageCircle: 'MessageCircle',
    Calendar: 'Calendar',
    BarChart3: 'BarChart3',
    ArrowUpRight: 'ArrowUpRight',
    ArrowDownRight: 'ArrowDownRight',
    TrendingUp: 'TrendingUp',
    TrendingDown: 'TrendingDown',
    Clock: 'Clock',
    DollarSign: 'DollarSign',
    UserPlus: 'UserPlus',
    CheckCircle: 'CheckCircle',
    AlertTriangle: 'AlertTriangle',
    Search: 'Search',
    Plus: 'Plus',
    Minus: 'Minus',
    Trash2: 'Trash2',
    Coins: 'Coins',
    Smartphone: 'Smartphone',
    Shield: 'Shield',
    WifiOff: 'WifiOff',
    Sparkles: 'Sparkles',
    Star: 'Star',
    Store: 'Store',
    ChefHat: 'ChefHat',
    Utensils: 'Utensils',
    Grid: 'Grid',
    List: 'List',
    Barcode: 'Barcode',
    Printer: 'Printer',
    RotateCcw: 'RotateCcw',
    Lock: 'Lock',
    KeyRound: 'KeyRound',
    AtSign: 'AtSign',
    Eye: 'Eye',
    EyeOff: 'EyeOff',
    LogOut: 'LogOut',
    User: 'User',
    Building2: 'Building2',
    HelpCircle: 'HelpCircle',
    Globe: 'Globe',
    CalendarClock: 'CalendarClock',
    ChevronUp: 'ChevronUp',
    ChevronLeft: 'ChevronLeft',
    ChevronDown: 'ChevronDown',
    ChevronRight: 'ChevronRight',
    Settings: 'Settings',
    Moon: 'Moon',
    Sun: 'Sun',
    Bell: 'Bell',
    Camera: 'Camera',
    Image: 'Image',
    Download: 'Download',
    Upload: 'Upload',
    Edit: 'Edit',
    Save: 'Save',
    Copy: 'Copy',
    Share: 'Share',
    MoreHorizontal: 'MoreHorizontal',
    MoreVertical: 'MoreVertical',
    Filter: 'Filter',
    SortAsc: 'SortAsc',
    SortDesc: 'SortDesc',
    RefreshCw: 'RefreshCw',
    Home: 'Home',
    ArrowLeft: 'ArrowLeft',
    ArrowRight: 'ArrowRight',
    ExternalLink: 'ExternalLink',
    Mail: 'Mail',
    Phone: 'Phone',
    MapPin: 'MapPin',
    Clock: 'Clock',
    Calendar: 'Calendar',
    Users: 'Users',
    User: 'User',
    Package: 'Package',
    Truck: 'Truck',
    CreditCard: 'CreditCard',
    DollarSign: 'DollarSign',
    BarChart3: 'BarChart3',
    ShoppingCart: 'ShoppingCart',
    ChefHat: 'ChefHat',
    Utensils: 'Utensils',
    Package: 'Package',
    Truck: 'Truck',
    MessageCircle: 'MessageCircle',
    Calendar: 'Calendar',
    Sparkles: 'Sparkles',
    Star: 'Star',
    Check: 'Check',
    X: 'X',
    CheckCircle: 'CheckCircle',
    AlertCircle: 'AlertCircle',
    Info: 'Info',
    AlertTriangle: 'AlertTriangle',
    ChevronDown: 'ChevronDown',
    ChevronUp: 'ChevronUp',
    ChevronLeft: 'ChevronLeft',
    ChevronRight: 'ChevronRight',
    Circle: 'Circle',
    Rect: 'Rect',
    Path: 'Path',
    Layout: 'Layout',
    Building2: 'Building2',
    Globe: 'Globe',
    Smartphone: 'Smartphone',
    Zap: 'Zap',
    Database: 'Database',
    Moon: 'Moon',
    Sun: 'Sun',
    // Additional icons
    Receipt: 'Receipt',
    ShieldCheck: 'ShieldCheck',
    ChefHat: 'ChefHat',
    Boxes: 'Boxes',
    BarChart3: 'BarChart3',
    Bike: 'Bike',
    Globe: 'Globe',
    MessageCircle: 'MessageCircle',
    CalendarClock: 'CalendarClock',
    ArrowUpRight: 'ArrowUpRight',
    ArrowDownRight: 'ArrowDownRight',
    TrendingUp: 'TrendingUp',
    TrendingDown: 'TrendingDown',
    Clock: 'Clock',
    DollarSign: 'DollarSign',
    Package: 'Package',
    UserPlus: 'UserPlus',
    CheckCircle: 'CheckCircle',
    AlertTriangle: 'AlertTriangle',
    Search: 'Search',
    Plus: 'Plus',
    Minus: 'Minus',
    Trash2: 'Trash2',
    Coins: 'Coins',
    Smartphone: 'Smartphone',
    Shield: 'Shield',
    X: 'X',
    Check: 'Check',
    ChevronDown: 'ChevronDown',
    Grid: 'Grid',
    List: 'List',
    Barcode: 'Barcode',
    Printer: 'Printer',
    RotateCcw: 'RotateCcw',
    UserPlus: 'UserPlus',
    Clock: 'Clock',
    Package: 'Package',
    Truck: 'Truck',
    WifiOff: 'WifiOff',
    AlertTriangle: 'AlertTriangle',
    // Missing icons
    Sparkles: 'Sparkles',
    Stars: 'Stars',
    ArrowLeft: 'ArrowLeft',
    AtSign: 'AtSign',
    KeyRound: 'KeyRound',
    Eye: 'Eye',
    EyeOff: 'EyeOff',
    LogOut: 'LogOut',
    Lock: 'Lock',
    Unlock: 'Unlock',
    Menu: 'Menu',
    ChevronDown: 'ChevronDown',
    ChevronRight: 'ChevronRight',
    ArrowLeft: 'ArrowLeft',
  };

  const mockedIcons = {};
  Object.keys(icons).forEach((key) => {
    mockedIcons[key] = ({ className, ...props }) => (
      <svg className={className} {...props} data-testid={`icon-${key.toLowerCase()}`} />
    );
  });

  return mockedIcons;
});

// Mock IntersectionObserver
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  observe() {}
  unobserve() {}
  disconnect() {}
};

// Mock ResizeObserver
global.ResizeObserver = class ResizeObserver {
  constructor() {}
  observe() {}
  unobserve() {}
  disconnect() {}
};

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
global.localStorage = localStorageMock;

// Mock sessionStorage
const sessionStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
global.sessionStorage = sessionStorageMock;

// Suppress console errors in tests
const originalError = console.error;
beforeAll(() => {
  console.error = (...args) => {
    if (
      typeof args[0] === 'string' &&
      args[0].includes('Warning: ReactDOM.render is no longer supported')
    ) {
      return;
    }
    originalError.call(console, ...args);
  };
});

afterAll(() => {
  console.error = originalError;
});