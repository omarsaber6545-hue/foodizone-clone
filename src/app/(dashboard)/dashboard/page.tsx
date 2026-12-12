'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import { Table } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { Avatar } from '@/components/ui/Avatar';
import { formatCurrency, formatRelativeTime } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';
import {
  ShoppingCart,
  CreditCard,
  Users,
  Package,
  Truck,
  MessageCircle,
  Calendar,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  TrendingDown,
  Clock,
  DollarSign,
  Package as PackageIcon,
  UserPlus,
  CheckCircle,
  AlertTriangle,
} from 'lucide-react';

const stats = [
  { label: 'مبيعات اليوم', value: '12,450', change: '+12%', trend: 'up', icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  { label: 'الطلبات', value: '87', change: '+5%', trend: 'up', icon: ShoppingCart, color: 'text-brand-500', bg: 'bg-brand-50' },
  { label: 'العملاء الجدد', value: '12', change: '+3%', trend: 'up', icon: UserPlus, color: 'text-sky-500', bg: 'bg-sky-50' },
  { label: 'مخزون منخفض', value: '5', change: '-2', trend: 'down', icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-50' },
];

const recentOrders = [
  { id: 'ORD-001', customer: 'أحمد محمد', type: 'DELIVERY', status: 'OUT_FOR_DELIVERY', total: 125.50, time: 'منذ 5 دقائق', items: 4 },
  { id: 'ORD-002', customer: 'سارة عبدالله', type: 'DINE_IN', status: 'READY', total: 89.00, time: 'منذ 12 دقيقة', items: 3 },
  { id: 'ORD-003', customer: 'محمد علي', type: 'TAKEAWAY', status: 'PREPARING', total: 67.50, time: 'منذ 25 دقيقة', items: 2 },
  { id: 'ORD-004', customer: 'فاطمة حسن', type: 'ONLINE', status: 'CONFIRMED', total: 156.75, time: 'منذ 38 دقيقة', items: 5 },
  { id: 'ORD-005', customer: 'خالد سعيد', type: 'DINE_IN', status: 'DELIVERED', total: 203.25, time: 'منذ ساعة', items: 6 },
];

const lowStockItems = [
  { name: 'صدر دجاج', current: 2, min: 10, unit: 'KG' },
  { name: 'بطاطس مقلية', current: 1, min: 5, unit: 'KG' },
  { name: 'كوكا كولا', current: 8, min: 24, unit: 'PCS' },
  { name: 'خبز برجر', current: 12, min: 20, unit: 'PCS' },
  { name: 'صلصة باربيكيو', current: 0, min: 5, unit: 'PCS' },
];

const topProducts = [
  { name: 'برجر كلاسيك', sold: 45, revenue: 1575 },
  { name: 'بطاطس مقلية', sold: 38, revenue: 570 },
  { name: 'كوكا كولا', sold: 32, revenue: 480 },
  { name: 'تشيكن برجر', sold: 28, revenue: 1120 },
  { name: 'آيس كريم', sold: 22, revenue: 440 },
];

export default function DashboardPage() {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'inventory' | 'analytics'>('overview');

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-ink">لوحة التحكم</h1>
            <p className="text-slate-500">مرحباً، {user?.name} — إليك ملخص أداء مطعمك اليوم</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm"><CheckCircle className="size-4 mr-2" /> تصدير التقرير</Button>
            <Button size="sm"><ShoppingCart className="size-4 mr-2" /> طلب جديد</Button>
          </div>
        </div>

        {/* Alerts */}
        <Alert variant="info" className="mb-4" title="تحديث النظام">
          إصدار جديد متاح (v2.4.0) مع تحسينات في سرعة الكاشير ودعم Apple Pay. <Button variant="ghost" size="sm" className="ml-2">تحديث الآن</Button>
        </Alert>

        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Card key={index} className="relative overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                    <p className="mt-1 text-2xl font-bold text-ink">{stat.value}</p>
                    <div className="mt-2 flex items-center gap-1">
                      <span className={cn('text-sm font-medium', stat.trend === 'up' ? 'text-emerald-500' : 'text-red-500')}>
                        {stat.trend === 'up' ? (
                          <>
                            <TrendingUp className="size-3.5" /> {stat.change}
                          </>
                        ) : (
                          <>
                            <TrendingDown className="size-3.5" /> {stat.change}
                          </>
                        )}
                      </span>
                      <span className="text-xs text-slate-400">vs الأمس</span>
                    </div>
                  </div>
                  <div className={cn('p-3 rounded-xl', stat.bg)}>
                    <stat.icon className={cn('size-6', stat.color)} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

        {/* Tabs */}
        <div className="border-b border-slate-200">
          <nav className="flex gap-1" aria-label="أقسام لوحة التحكم">
            {[
              { id: 'overview', label: 'نظرة عامة', icon: BarChart3 },
              { id: 'orders', label: 'الطلبات', icon: ShoppingCart },
              { id: 'inventory', label: 'المخزون', icon: Package },
              { id: 'analytics', label: 'التحليلات', icon: BarChart3 },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={cn(
                  'flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors',
                  activeTab === tab.id
                    ? 'text-brand-600 border-brand-500'
                    : 'text-slate-500 hover:text-slate-700'
                )}
              >
                <tab.icon className="size-4" /> {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Recent Orders & Low Stock */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Recent Orders */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>أحدث الطلبات</CardTitle>
                  <Link href="/pos" className="text-sm text-brand-500 hover:text-brand-600">عرض الكل</Link>
                </CardHeader>
                <CardContent>
                  <Table
                    columns={[
                      { key: 'id', header: 'الطلب', accessor: (row) => <span className="font-medium">{row.id}</span> },
                      { key: 'customer', header: 'العميل', accessor: (row) => row.customer },
                      { key: 'type', header: 'النوع', accessor: (row) => <Badge variant={row.type === 'DELIVERY' ? 'info' : row.type === 'DINE_IN' ? 'default' : 'warning'}>{row.type}</Badge> },
                      { key: 'status', header: 'الحالة', accessor: (row) => <Badge variant={row.status === 'DELIVERED' ? 'success' : row.status === 'READY' ? 'info' : row.status === 'PREPARING' ? 'warning' : 'default'}>{row.status}</Badge> },
                      { key: 'total', header: 'المجموع', accessor: (row) => <span className="font-medium">{formatCurrency(row.total)}</span> },
                      { key: 'time', header: 'الوقت', accessor: (row) => <span className="text-slate-500 text-sm">{row.time}</span> },
                    ]}
                    data={recentOrders}
                    keyAccessor={(row) => row.id}
                    selectable={false}
                  />
                </CardContent>
              </Card>

              {/* Low Stock */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center gap-2"><AlertTriangle className="size-4 text-amber-500" /> مخزون منخفض</CardTitle>
                  <Link href="/inventory" className="text-sm text-brand-500 hover:text-brand-600">عرض الكل</Link>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {lowStockItems.map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-amber-50">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-white shadow-sm">
                            <PackageIcon className="size-5 text-amber-600" />
                          </div>
                          <div>
                            <p className="font-medium text-ink">{item.name}</p>
                            <p className="text-sm text-slate-500">الحد الأدنى: {item.min} {item.unit}</p>
                          </div>
                        </div>
                        <div className="text-end">
                          <p className="font-bold text-amber-600">{item.current} {item.unit}</p>
                          <Progress value={Math.min((item.current / item.min) * 100, 100)} max={100} size="sm" variant="warning" className="w-32" />
                        </div>
                      </div>
                    ))}
                    <Button variant="outline" className="w-full mt-2" size="sm">إنشاء أمر شراء تلقائي</Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Top Products & Quick Actions */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Top Products */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>الأصناف الأكثر مبيعاً</CardTitle>
                  <Link href="/analytics" className="text-sm text-brand-500 hover:text-brand-600">عرض التفاصيل</Link>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {topProducts.map((product, index) => (
                      <div key={index} className="flex items-center gap-4">
                        <div className="flex items-center justify-center size-10 rounded-xl bg-brand-50 text-brand-600 font-bold">
                          {index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-ink truncate">{product.name}</p>
                          <p className="text-sm text-slate-500">{product.sold} طلب • {formatCurrency(product.revenue)}</p>
                        </div>
                        <Progress value={Math.round((product.sold / topProducts[0].sold) * 100)} max={100} size="sm" variant="default" className="w-24" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>إجراءات سريعة</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Link href="/pos" className="group p-4 rounded-xl border border-slate-200 hover:border-brand-300 hover:bg-brand-50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="p-3 rounded-xl bg-brand-50 text-brand-600 group-hover:bg-brand-100 transition-colors">
                          <ShoppingCart className="size-5" />
                        </div>
                        <div>
                          <p className="font-medium text-ink">طلب جديد</p>
                          <p className="text-sm text-slate-500">فتح الكاشير</p>
                        </div>
                      </div>
                    </Link>
                    <Link href="/inventory" className="group p-4 rounded-xl border border-slate-200 hover:border-brand-300 hover:bg-brand-50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100 transition-colors">
                          <Package className="size-5" />
                        </div>
                        <div>
                          <p className="font-medium text-ink">إدارة المخزون</p>
                          <p className="text-sm text-slate-500">مراجعة الأصناف</p>
                        </div>
                      </div>
                    </Link>
                    <Link href="/delivery" className="group p-4 rounded-xl border border-slate-200 hover:border-brand-300 hover:bg-brand-50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="p-3 rounded-xl bg-sky-50 text-sky-600 group-hover:bg-sky-100 transition-colors">
                          <Truck className="size-5" />
                        </div>
                        <div>
                          <p className="font-medium text-ink">التوصيل</p>
                          <p className="text-sm text-slate-500">متابعة السائقين</p>
                        </div>
                      </div>
                    </Link>
                    <Link href="/analytics" className="group p-4 rounded-xl border border-slate-200 hover:border-brand-300 hover:bg-brand-50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="p-3 rounded-xl bg-violet-50 text-violet-600 group-hover:bg-violet-100 transition-colors">
                          <BarChart3 className="size-5" />
                        </div>
                        <div>
                          <p className="font-medium text-ink">التقارير</p>
                          <p className="text-sm text-slate-500">تحليل الأداء</p>
                        </div>
                      </div>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>جميع الطلبات</CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">تصفية</Button>
                <Button size="sm"><ShoppingCart className="size-4 mr-2" /> طلب جديد</Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table
                columns={[
                  { key: 'id', header: 'الطلب', accessor: (row) => <span className="font-medium">{row.id}</span> },
                  { key: 'customer', header: 'العميل', accessor: (row) => row.customer },
                  { key: 'type', header: 'النوع', accessor: (row) => <Badge variant={row.type === 'DELIVERY' ? 'info' : row.type === 'DINE_IN' ? 'default' : 'warning'}>{row.type}</Badge> },
                  { key: 'status', header: 'الحالة', accessor: (row) => <Badge variant={row.status === 'DELIVERED' ? 'success' : row.status === 'READY' ? 'info' : row.status === 'PREPARING' ? 'warning' : 'default'}>{row.status}</Badge> },
                  { key: 'total', header: 'المجموع', accessor: (row) => <span className="font-medium">{formatCurrency(row.total)}</span> },
                  { key: 'time', header: 'الوقت', accessor: (row) => <span className="text-slate-500 text-sm">{row.time}</span> },
                  { key: 'items', header: 'الأصناف', accessor: (row) => <span className="text-slate-500">{row.items} أصناف</span> },
                ]}
                data={recentOrders}
                keyAccessor={(row) => row.id}
                selectable={true}
                pagination={{
                  page: 1,
                  pageSize: 10,
                  total: 150,
                  onPageChange: () => {},
                  onPageSizeChange: () => {},
                }}
              />
            </CardContent>
          </Card>
        )}

        {activeTab === 'inventory' && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>إدارة المخزون</CardTitle>
              <Button><Package className="size-4 mr-2" /> صنف جديد</Button>
            </CardHeader>
            <CardContent>
              <Alert variant="warning" title="تنبيه مخزون" className="mb-4">
                هناك 5 أصناف وصلت للحد الأدنى، و 1 صنف نفد تماماً. <Button variant="outline" size="sm" className="ml-2">إنشاء أمر شراء</Button>
              </Alert>
              <Table
                columns={[
                  { key: 'name', header: 'الصنف', accessor: (row) => <span className="font-medium">{row.name}</span> },
                  { key: 'current', header: 'المخزون الحالي', accessor: (row) => <span>{row.current} {row.unit}</span> },
                  { key: 'min', header: 'الحد الأدنى', accessor: (row) => <span>{row.min} {row.unit}</span> },
                  { key: 'status', header: 'الحالة', accessor: (row) => row.current <= 0 ? <Badge variant="danger">نفاد</Badge> : row.current <= row.min ? <Badge variant="warning">منخفض</Badge> : <Badge variant="success">متوفر</Badge> },
                  { key: 'value', header: 'القيمة', accessor: (row) => <span className="font-medium">{formatCurrency(row.current * 25)}</span> },
                ]}
                data={lowStockItems.map((item, i) => ({ ...item, id: i }))}
                keyAccessor={(row) => row.name}
              />
            </CardContent>
          </Card>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardContent className="p-6">
                  <p className="text-sm text-slate-500">إجمالي المبيعات</p>
                  <p className="mt-1 text-3xl font-bold text-ink">45,230 ريال</p>
                  <p className="mt-2 text-sm text-emerald-500 flex items-center gap-1"><TrendingUp className="size-3.5" /> +15.3% من الشهر الماضي</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <p className="text-sm text-slate-500">متوسط الطلب</p>
                  <p className="mt-1 text-3xl font-bold text-ink">185 ريال</p>
                  <p className="mt-2 text-sm text-emerald-500 flex items-center gap-1"><TrendingUp className="size-3.5" /> +8.2%</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <p className="text-sm text-slate-500">الطلبات المكتملة</p>
                  <p className="mt-1 text-3xl font-bold text-ink">1,234</p>
                  <p className="mt-2 text-sm text-emerald-500 flex items-center gap-1"><TrendingUp className="size-3.5" /> +12%</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <p className="text-sm text-slate-500">معدل الإلغاء</p>
                  <p className="mt-1 text-3xl font-bold text-ink">2.1%</p>
                  <p className="mt-2 text-sm text-emerald-500 flex items-center gap-1"><TrendingDown className="size-3.5" /> -0.5%</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader><CardTitle>المبيعات حسب الساعة</CardTitle></CardHeader>
                <CardContent>
                  <div className="h-64 flex items-end justify-around gap-1">
                    {[12, 19, 8, 25, 35, 28, 42, 38, 55, 62, 58, 45].map((height, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <div className="w-full bg-brand-500 rounded-t transition-all hover:bg-brand-600" style={{ height: `${height}%` }} />
                        <span className="text-xs text-slate-500">{i + 8}:00</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>المبيعات حسب القناة</CardTitle></CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { label: 'الصالة', value: 45, color: 'bg-brand-500' },
                      { label: 'التوصيل', value: 30, color: 'bg-sky-500' },
                      { label: 'سفري', value: 15, color: 'bg-amber-500' },
                      { label: 'أونلاين', value: 10, color: 'bg-violet-500' },
                    ].map((channel) => (
                      <div key={channel.label} className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded ${channel.color}`} />
                        <span className="text-sm font-medium w-24">{channel.label}</span>
                        <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div className={`h-full ${channel.color} rounded-full`} style={{ width: `${channel.value}%` }} />
                        </div>
                        <span className="text-sm text-slate-500 w-12 text-end">{channel.value}%</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}