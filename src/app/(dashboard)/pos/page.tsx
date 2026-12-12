'use client';

import { useState, useEffect, useRef } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Table } from '@/components/ui/Table';
import { Dropdown, DropdownItem } from '@/components/ui/Dropdown';
import { Progress } from '@/components/ui/Progress';
import { Alert } from '@/components/ui/Alert';
import { Tabs, TabPanel } from '@/components/ui/Tabs';
import { Avatar } from '@/components/ui/Avatar';
import { formatCurrency, cn } from '@/lib/utils';
import { usePosStore } from '@/store/posStore';
import { useAuthStore } from '@/store/authStore';
import {
  Search,
  Plus,
  Minus,
  Trash2,
  CreditCard,
  DollarSign,
  Coins,
  Smartphone,
  Shield,
  X,
  Check,
  ChevronDown,
  Grid,
  List,
  Barcode,
  Printer,
  RotateCcw,
  UserPlus,
  Clock,
  Package,
  Truck,
  WifiOff,
  AlertTriangle,
} from 'lucide-react';

const categories = [
  { id: 'all', name: 'الكل', icon: Grid },
  { id: 'burgers', name: 'البرجر', icon: Package },
  { id: 'sides', name: 'المقبلات', icon: Package },
  { id: 'drinks', name: 'المشروبات', icon: Truck },
  { id: 'desserts', name: 'الحلويات', icon: Package },
];

const products = [
  { id: '1', name: 'برجر كلاسيك', price: 35, category: 'burgers', image: '/burger-classic.jpg', variants: [], modifiers: [] },
  { id: '2', name: 'برجر دبل', price: 45, category: 'burgers', image: '/burger-double.jpg', variants: [], modifiers: [] },
  { id: '3', name: 'برجر تشيكن', price: 30, category: 'burgers', image: '/burger-chicken.jpg', variants: [], modifiers: [] },
  { id: '4', name: 'بطاطس مقلية', price: 15, category: 'sides', image: '/fries.jpg', variants: [], modifiers: [] },
  { id: '5', name: 'بطاطس بالجبنة', price: 20, category: 'sides', image: '/fries-cheese.jpg', variants: [], modifiers: [] },
  { id: '6', name: 'أونين رينغز', price: 18, category: 'sides', image: '/onion-rings.jpg', variants: [], modifiers: [] },
  { id: '7', name: 'كوكا كولا', price: 8, category: 'drinks', image: '/coke.jpg', variants: [], modifiers: [] },
  { id: '8', name: 'سبرايت', price: 8, category: 'drinks', image: '/sprite.jpg', variants: [], modifiers: [] },
  { id: '9', name: 'ماء معدني', price: 5, category: 'drinks', image: '/water.jpg', variants: [], modifiers: [] },
  { id: '10', name: 'آيس كريم فانيليا', price: 12, category: 'desserts', image: '/icecream-vanilla.jpg', variants: [], modifiers: [] },
  { id: '11', name: 'آيس كريم شوكولاتة', price: 14, category: 'desserts', image: '/icecream-chocolate.jpg', variants: [], modifiers: [] },
  { id: '12', name: 'تشيز كيك', price: 22, category: 'desserts', image: '/cheesecake.jpg', variants: [], modifiers: [] },
];

const tables = [
  { id: '1', number: '1', status: 'AVAILABLE', capacity: 4 },
  { id: '2', number: '2', status: 'AVAILABLE', capacity: 4 },
  { id: '3', number: '3', status: 'OCCUPIED', capacity: 2 },
  { id: '4', number: '4', status: 'AVAILABLE', capacity: 6 },
  { id: '5', number: '5', status: 'RESERVED', capacity: 4 },
  { id: '6', number: '6', status: 'AVAILABLE', capacity: 2 },
  { id: '7', number: '7', status: 'AVAILABLE', capacity: 4 },
  { id: '8', number: '8', status: 'BLOCKED', capacity: 8 },
];

const customers = [
  { id: '1', name: 'أحمد محمد', phone: '+966501234567', email: 'ahmed@email.com', totalOrders: 15, totalSpent: 2450 },
  { id: '2', name: 'سارة عبدالله', phone: '+966507654321', email: 'sara@email.com', totalOrders: 8, totalSpent: 1200 },
  { id: '3', name: 'محمد علي', phone: '+966555123456', totalOrders: 22, totalSpent: 3800 },
];

export default function PosPage() {
  const { user } = useAuthStore();
  const {
    cart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    selectedTable,
    setSelectedTable,
    selectedCustomer,
    setSelectedCustomer,
    appliedDiscount,
    applyDiscount,
    removeDiscount,
    paymentMethod,
    setPaymentMethod,
    orderType,
    setOrderType,
    orderNotes,
    setOrderNotes,
    kitchenNotes,
    setKitchenNotes,
    isProcessing,
    setIsProcessing,
    getSubtotal,
    getDiscountAmount,
    getTaxAmount,
    getServiceCharge,
    getDeliveryFee,
    getGrandTotal,
    getChangeAmount,
    canCheckout,
  } = usePosStore();

  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showTableModal, setShowTableModal] = useState(false);
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [showDiscountModal, setShowDiscountModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paidAmount, setPaidAmount] = useState('');
  const [discountValue, setDiscountValue] = useState('');
  const [discountType, setDiscountType] = useState<'percentage' | 'fixed'>('percentage');

  const filteredProducts = products.filter((p) => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleQuantityChange = (productId: string, delta: number) => {
    const item = cart.find((c) => c.product.id === productId);
    if (item) {
      const newQty = Math.max(1, item.quantity + delta);
      updateCartItem(productId, undefined, { quantity: newQty, subtotal: item.product.price * newQty });
    }
  };

  const handleCheckout = async () => {
    if (!canCheckout()) return;
    setIsProcessing(true);
    setShowPaymentModal(false);
    
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Clear cart after successful payment
    clearCart();
    setSelectedTable(null);
    setSelectedCustomer(null);
    removeDiscount();
    setPaymentMethod(null);
    setOrderNotes('');
    setKitchenNotes('');
    setPaidAmount('');
    
    setIsProcessing(false);
  };

  return (
    <DashboardLayout>
      <div className="h-[calc(100vh-4rem)] flex flex-col">
        {/* Top Bar */}
        <div className="sticky top-0 z-20 bg-white border-b border-slate-100 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold text-ink">نقطة البيع</h1>
            <Tabs value={orderType} onChange={setOrderType}>
              <Tabs.Trigger value="DINE_IN">الصالة</Tabs.Trigger>
              <Tabs.Trigger value="TAKEAWAY">سفري</Tabs.Trigger>
              <Tabs.Trigger value="DELIVERY">التوصيل</Tabs.Trigger>
              <Tabs.Trigger value="ONLINE">أونلاين</Tabs.Trigger>
            </Tabs>
            <div className="flex items-center gap-2 ml-auto">
              <Button variant="outline" size="sm" onClick={() => setShowTableModal(true)}>
                <Grid className="size-4 mr-2" /> طاولة: {selectedTable?.number || 'غير محددة'}
              </Button>
              <Button variant="outline" size="sm" onClick={() => setShowCustomerModal(true)}>
                <UserPlus className="size-4 mr-2" /> عميل: {selectedCustomer?.name || 'زبون عادي'}
              </Button>
            </div>
          </div>

          {/* Offline Indicator */}
          <div className="flex items-center gap-2 sm:ml-auto">
            <Badge variant="success" dot className="flex items-center gap-1">
              <WifiOff className="size-3" /> أونلاين
            </Badge>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Panel - Products */}
          <div className="w-full lg:w-3/5 border-r border-slate-100 flex flex-col">
            {/* Search & Categories */}
            <div className="p-4 border-b border-slate-100 bg-slate-50/50 sticky top-0 z-10 bg-white">
              <div className="flex gap-3 mb-3">
                <div className="relative flex-1">
                  <Search className="absolute start-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                  <Input
                    placeholder="ابحث عن منتج..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="ps-11 h-11"
                  />
                </div>
                <Button variant="outline" size="icon" onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}>
                  {viewMode === 'grid' ? <List className="size-4" /> : <Grid className="size-4" />}
                </Button>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {categories.map((cat) => (
                  <Button
                    key={cat.id}
                    variant={activeCategory === cat.id ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setActiveCategory(cat.id)}
                    className="whitespace-nowrap gap-1"
                  >
                    <cat.icon className="size-3.5" /> {cat.name}
                  </Button>
                ))}
              </div>
            </div>

            {/* Products Grid */}
            <div className="flex-1 overflow-y-auto p-4" style={{ maxHeight: 'calc(100vh - 300px)' }}>
              {viewMode === 'grid' ? (
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredProducts.map((product) => (
                    <Button
                      key={product.id}
                      variant="outline"
                      className={cn(
                        'h-28 flex-col gap-2 p-3 transition-all hover:border-brand-300 hover:bg-brand-50',
                        'group'
                      )}
                      onClick={() => addToCart({ ...product, basePrice: product.price, salePrice: product.price } as any)}
                    >
                      <div className="flex-1 flex flex-col items-center gap-1">
                        <div className="w-full h-16 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-brand-50 transition-colors">
                          <Package className="size-8 text-slate-400 group-hover:text-brand-500 transition-colors" />
                        </div>
                        <span className="font-medium text-sm text-center text-ink">{product.name}</span>
                      </div>
                      <div className="text-end">
                        <span className="font-bold text-lg text-ink">{formatCurrency(product.price)}</span>
                        <Badge variant="default" size="sm" className="mt-1">{product.category}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredProducts.map((product) => (
                    <Button
                      key={product.id}
                      variant="outline"
                      className="h-16 flex-row gap-4 p-3 justify-start transition-all hover:border-brand-300 hover:bg-brand-50"
                      onClick={() => addToCart({ ...product, basePrice: product.price, salePrice: product.price } as any)}
                    >
                      <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
                        <Package className="size-6 text-slate-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="font-medium text-ink">{product.name}</span>
                        <span className="text-sm text-slate-500">{product.category}</span>
                      </div>
                      <span className="font-bold text-lg text-ink whitespace-nowrap">{formatCurrency(product.price)}</span>
                    </Button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Cart */}
          <div className="lg:w-2/5 flex flex-col min-w-0">
            {/* Cart Header */}
            <div className="sticky top-0 z-10 bg-white border-b border-slate-100 p-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-bold text-ink">السلة ({cart.length})</h2>
                {cart.length > 0 && (
                  <Button variant="ghost" size="sm" onClick={clearCart}>
                    <Trash2 className="size-4 mr-1" /> تفريغ
                  </Button>
                )}
              </div>

              {/* Order Type Badges */}
              <div className="flex gap-2 mb-3">
                <Badge variant={orderType === 'DINE_IN' ? 'success' : 'outline'} className="flex-1 text-center">
                  <span className="mr-1">{orderType === 'DINE_IN' ? '✓' : ''}</span> صالة
                </Badge>
                <Badge variant={orderType === 'TAKEAWAY' ? 'info' : 'outline'} className="flex-1 text-center">
                  <span className="mr-1">{orderType === 'TAKEAWAY' ? '✓' : ''}</span> سفري
                </Badge>
                <Badge variant={orderType === 'DELIVERY' ? 'warning' : 'outline'} className="flex-1 text-center">
                  <span className="mr-1">{orderType === 'DELIVERY' ? '✓' : ''}</span> توصيل
                </Badge>
              </div>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-slate-400">
                  <Package className="size-16 mb-4 opacity-50" />
                  <p className="text-lg font-medium">السلة فارغة</p>
                  <p className="text-sm">أضف منتجات من القائمة</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div key={`${item.product.id}-${item.variant?.id}`} className="flex gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
                        <Package className="size-6 text-slate-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-ink truncate">{item.product.name}</span>
                          <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.product.id, undefined)}>
                            <Trash2 className="size-4 text-red-500" />
                          </Button>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <Button variant="outline" size="icon" onClick={() => handleQuantityChange(item.product.id, -1)}>
                            <Minus className="size-4" />
                          </Button>
                          <span className="w-8 text-center font-bold text-ink">{item.quantity}</span>
                          <Button variant="outline" size="icon" onClick={() => handleQuantityChange(item.product.id, 1)}>
                            <Plus className="size-4" />
                          </Button>
                          <span className="font-bold text-ink ml-auto">{formatCurrency(item.subtotal)}</span>
                        </div>
                      </div>
                    ))}
                </div>
              )}

            {/* Cart Summary */}
            <div className="border-t border-slate-100 p-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">المجموع الفرعي</span>
                <span className="font-medium">{formatCurrency(getSubtotal())}</span>
              </div>
              
              {appliedDiscount && (
                <div className="flex justify-between text-sm text-emerald-600">
                  <span>خصم ({appliedDiscount.type === 'PERCENTAGE' ? appliedDiscount.value + '%' : formatCurrency(appliedDiscount.value)})</span>
                  <span className="font-medium">- {formatCurrency(getDiscountAmount())}</span>
                  <Button variant="ghost" size="icon" onClick={removeDiscount}><X className="size-4" /></Button>
                </div>
              )}

              <div className="flex justify-between text-sm">
                <span className="text-slate-500">الضريبة (15%)</span>
                <span className="font-medium">{formatCurrency(getTaxAmount())}</span>
              </div>

              {orderType === 'DELIVERY' && (
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">رسوم التوصيل</span>
                  <span className="font-medium">{formatCurrency(getDeliveryFee())}</span>
                </div>
              )}

              <div className="flex justify-between text-sm">
                <span className="text-slate-500">رسوم الخدمة</span>
                <span className="font-medium">{formatCurrency(getServiceCharge())}</span>
              </div>

              <div className="border-t border-slate-100 pt-3 flex justify-between text-lg font-bold">
                <span>الإجمالي</span>
                <span className="text-brand-600">{formatCurrency(getGrandTotal())}</span>
              </div>

              {/* Payment Methods */}
              <div className="space-y-2 pt-2">
                <p className="text-sm font-medium text-slate-500">طريقة الدفع</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {[
                    { id: 'CASH', label: 'نقدي', icon: DollarSign },
                    { id: 'CARD', label: 'بطاقة', icon: CreditCard },
                    { id: 'MEDEE', label: 'مدى', icon: Shield },
                    { id: 'APPLE_PAY', label: 'Apple Pay', icon: Smartphone },
                    { id: 'STC_PAY', label: 'STC Pay', icon: Smartphone },
                    { id: 'URPAY', label: 'URPay', icon: Smartphone },
                  ].map((method) => (
                    <Button
                      key={method.id}
                      variant={paymentMethod === method.id ? 'primary' : 'outline'}
                      className="h-14 flex-col gap-2"
                      onClick={() => setPaymentMethod(method.id as any)}
                    >
                      <method.icon className="size-5" />
                      <span className="font-medium">{method.label}</span>
                    </Button>
                  ))}
                </div>
              </div>

              {/* Checkout Button */}
              <Button
                className="w-full h-14 text-lg mt-2"
                onClick={() => setShowPaymentModal(true)}
                disabled={!canCheckout() || isProcessing}
                loading={isProcessing}
              >
                <Check className="size-5 mr-2" />
                إتمام الدفع - {formatCurrency(getGrandTotal())}
              </Button>

              {/* Quick Amount Buttons */}
              {paymentMethod === 'CASH' && (
                <div className="grid grid-cols-3 gap-2 mt-3">
                  {['50', '100', '200', '500', '1000', 'المبلغ'].map((amt) => (
                    <Button
                      key={amt}
                      variant="outline"
                      size="sm"
                      className="h-11"
                      onClick={() => amt !== 'المبلغ' ? setPaidAmount(amt) : {}}
                    >
                      {amt === 'المبلغ' ? <Barcode className="size-4" /> : `${amt} ر.س`}
                    </Button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <Modal isOpen={showTableModal} onClose={() => setShowTableModal(false)} title="اختر طاولة" size="lg">
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {tables.map((table) => (
            <Button
              key={table.id}
              variant={selectedTable?.id === table.id ? 'primary' : table.status === 'AVAILABLE' ? 'outline' : 'ghost'}
              className="h-24 flex-col gap-2"
              onClick={() => table.status === 'AVAILABLE' || table.status === 'RESERVED' ? setSelectedTable(table) : {}}
              disabled={table.status === 'OCCUPIED' || table.status === 'BLOCKED'}
            >
              <div className={cn('size-12 rounded-xl flex items-center justify-center font-bold', table.status === 'AVAILABLE' ? 'bg-emerald-50 text-emerald-600' : table.status === 'OCCUPIED' ? 'bg-red-50 text-red-600' : table.status === 'RESERVED' ? 'bg-amber-50 text-amber-600' : 'bg-slate-100 text-slate-400')}>
                {table.number}
              </div>
              <span className="text-sm font-medium">طاولة {table.number}</span>
              <Badge variant={table.status === 'AVAILABLE' ? 'success' : table.status === 'OCCUPIED' ? 'danger' : table.status === 'RESERVED' ? 'warning' : 'default'} size="sm">
                {table.status === 'AVAILABLE' ? 'متاح' : table.status === 'OCCUPIED' ? 'مشغول' : table.status === 'RESERVED' ? 'محجوز' : 'محظور'}
              </Badge>
            </Button>
          ))}
        </div>
      </Modal>

      <Modal isOpen={showCustomerModal} onClose={() => setShowCustomerModal(false)} title="اختر عميل" size="lg">
        <div className="space-y-3">
          <Button
            variant={!selectedCustomer ? 'primary' : 'outline'}
            className="w-full justify-start gap-3 p-4"
            onClick={() => setSelectedCustomer(null)}
          >
            <UserPlus className="size-6 text-slate-400" />
            <div className="text-start">
              <p className="font-medium text-ink">زبون عادي (بدون حساب)</p>
              <p className="text-sm text-slate-500">طلب سريع بدون بيانات عميل</p>
            </div>
          </Button>
          {customers.map((customer) => (
            <Button
              key={customer.id}
              variant={selectedCustomer?.id === customer.id ? 'primary' : 'outline'}
              className="w-full justify-start gap-3 p-4"
              onClick={() => setSelectedCustomer(customer)}
            >
              <Avatar name={customer.name} size="lg" />
              <div className="text-start flex-1">
                <p className="font-medium text-ink">{customer.name}</p>
                <p className="text-sm text-slate-500">{customer.phone} • {customer.totalOrders} طلب • {formatCurrency(customer.totalSpent)}</p>
              </div>
            </Button>
          ))}
          <Button variant="outline" className="w-full" onClick={() => {}}>+ إضافة عميل جديد</Button>
        </div>
      </Modal>

      <Modal isOpen={showDiscountModal} onClose={() => setShowDiscountModal(false)} title="تطبيق خصم" size="md">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-500 mb-2">نوع الخصم</label>
            <div className="flex gap-3">
              <Button variant={discountType === 'percentage' ? 'primary' : 'outline'} className="flex-1" onClick={() => setDiscountType('percentage')}>
                نسبة مئوية (%)
              </Button>
              <Button variant={discountType === 'fixed' ? 'primary' : 'outline'} className="flex-1" onClick={() => setDiscountType('fixed')}>
                مبلغ ثابت
              </Button>
            </div>
          </div>
          <Input
            label="قيمة الخصم"
            placeholder={discountType === 'percentage' ? 'مثال: 10' : 'مثال: 50'}
            value={discountValue}
            onChange={(e) => setDiscountValue(e.target.value)}
            type="number"
            min="0"
            step={discountType === 'percentage' ? '1' : '0.01'}
          />
          <Input
            label="السبب (اختياري)"
            placeholder="مثال: عميل دائم، عرض خاص"
          />
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => setShowDiscountModal(false)}>إلغاء</Button>
            <Button className="flex-1" onClick={() => {
              const value = parseFloat(discountValue);
              if (value > 0) {
                applyDiscount({
                  id: `discount-${Date.now()}`,
                  type: discountType.toUpperCase() as 'PERCENTAGE' | 'FIXED',
                  value,
                  label: discountType === 'percentage' ? `${value}%` : formatCurrency(value),
                });
                setShowDiscountModal(false);
                setDiscountValue('');
              }
            }}>
              تطبيق
            </Button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={showPaymentModal} onClose={() => setShowPaymentModal(false)} title="إتمام الدفع" size="lg">
        <div className="space-y-6">
          <Alert variant="info" title="ملخص الدفع">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span>الإجمالي</span><span className="font-bold">{formatCurrency(getGrandTotal())}</span></div>
              <div className="flex justify-between"><span>طريقة الدفع</span><span className="font-medium capitalize">{paymentMethod?.toLowerCase().replace('_', ' ') || 'غير محدد'}</span></div>
            </div>
          </Alert>

          {paymentMethod === 'CASH' && (
            <div className="space-y-4">
              <Input
                label="المبلغ المستلم"
                value={paidAmount}
                onChange={(e) => setPaidAmount(e.target.value)}
                type="number"
                placeholder="مثال: 200"
              />
              <div className="grid grid-cols-3 gap-2">
                {['100', '200', '500', '1000', 'المبلغ الدقيق', 'إلغاء'].map((amt) => (
                  <Button key={amt} variant={amt === 'المبلغ الدقيق' ? 'primary' : 'outline'} onClick={() => amt === 'المبلغ الدقيق' ? setPaidAmount(String(getGrandTotal())) : amt === 'إلغاء' ? setPaidAmount('') : setPaidAmount(amt)}>
                    {amt}
                  </Button>
                ))}
              </div>
              {paidAmount && (
                <Alert variant={parseFloat(paidAmount) >= getGrandTotal() ? 'success' : 'warning'} title={parseFloat(paidAmount) >= getGrandTotal() ? 'المبلغ كافٍ' : 'المبلغ غير كافٍ'}>
                  الباقي: {formatCurrency(getChangeAmount(parseFloat(paidAmount)))}
                </Alert>
              )}
            </div>
          )}

          <div className="flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => setShowPaymentModal(false)}>إلغاء</Button>
            <Button className="flex-1" onClick={handleCheckout} disabled={isProcessing} loading={isProcessing}>
              {paymentMethod === 'CASH' && paidAmount && parseFloat(paidAmount) < getGrandTotal() ? 'المبلغ غير كافٍ' : 'تأكيد الدفع'}
            </Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}