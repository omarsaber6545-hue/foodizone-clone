'use client';

import { useState, Fragment, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { ChevronUp, ChevronDown, Check } from 'lucide-react';

export interface Column<T> {
  key: string;
  header: string;
  accessor: (row: T) => ReactNode;
  sortable?: boolean;
  width?: string;
  align?: 'start' | 'center' | 'end';
  className?: string;
  headerClassName?: string;
  cellClassName?: string;
}

export interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyAccessor: (row: T) => string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  onSort?: (key: string, order: 'asc' | 'desc') => void;
  onRowClick?: (row: T) => void;
  selectedRows?: Set<string>;
  onSelectionChange?: (selected: Set<string>) => void;
  selectable?: boolean;
  loading?: boolean;
  emptyMessage?: string;
  emptyIcon?: ReactNode;
  pagination?: {
    page: number;
    pageSize: number;
    total: number;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
  };
  className?: string;
  striped?: boolean;
  hoverable?: boolean;
  bordered?: boolean;
}

export function Table<T>({
  columns,
  data,
  keyAccessor,
  sortBy,
  sortOrder,
  onSort,
  onRowClick,
  selectedRows,
  onSelectionChange,
  selectable = false,
  loading = false,
  emptyMessage = 'لا توجد بيانات',
  emptyIcon,
  pagination,
  className,
  striped = true,
  hoverable = true,
  bordered = true,
}: TableProps<T>) {
  const [sortConfig, setSortConfig] = useState<{ key: string; order: 'asc' | 'desc' } | null>(
    sortBy ? { key: sortBy, order: sortOrder || 'asc' } : null
  );

  const handleSort = (key: string) => {
    if (!onSort) return;
    const currentOrder = sortConfig?.key === key ? sortConfig.order : 'asc';
    const newOrder = currentOrder === 'asc' ? 'desc' : 'asc';
    setSortConfig({ key, order: newOrder });
    onSort(key, newOrder);
  };

  const isSelected = (row: T) => selectedRows?.has(keyAccessor(row)) || false;
  const toggleSelect = (row: T) => {
    if (!onSelectionChange) return;
    const newSelected = new Set(selectedRows || []);
    const key = keyAccessor(row);
    if (newSelected.has(key)) {
      newSelected.delete(key);
    } else {
      newSelected.add(key);
    }
    onSelectionChange(newSelected);
  };

  const allSelected = data.length > 0 && data.every((row) => isSelected(row));
  const someSelected = data.some((row) => isSelected(row));

  if (loading) {
    return (
      <div className="overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full" role="grid">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              {selectable && <th className="px-4 py-3 w-12" />}
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    'px-4 py-3 text-sm font-medium text-slate-500',
                    col.align === 'center' && 'text-center',
                    col.align === 'end' && 'text-end',
                    col.headerClassName
                  )}
                  style={{ width: col.width }}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 5 }).map((_, i) => (
              <tr key={i} className="animate-pulse">
                {selectable && <td className="px-4 py-3 w-12" />}
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3">
                    <div className="h-4 bg-slate-200 rounded w-3/4" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className={cn('overflow-x-auto rounded-2xl border border-slate-200', className)}>
      <table className="w-full" role="grid">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-100">
            {selectable && (
              <th className="px-4 py-3 w-12">
                <input
                  type="checkbox"
                  checked={allSelected}
                  indeterminate={someSelected && !allSelected}
                  onChange={() => {
                    if (!onSelectionChange) return;
                    if (allSelected) {
                      onSelectionChange(new Set());
                    } else {
                      onSelectionChange(new Set(data.map(keyAccessor)));
                    }
                  }}
                  className="size-4 rounded border-slate-300 text-brand-500 focus:ring-brand-500"
                  aria-label="تحديد الكل"
                />
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={cn(
                  'px-4 py-3 text-sm font-medium text-slate-500',
                  col.align === 'center' && 'text-center',
                  col.align === 'end' && 'text-end',
                  col.sortable && 'cursor-pointer select-none hover:text-slate-700',
                  col.headerClassName
                )}
                style={{ width: col.width }}
                onClick={col.sortable ? () => handleSort(col.key) : undefined}
                aria-sort={
                  sortConfig?.key === col.key
                    ? sortConfig.order === 'asc'
                      ? 'ascending'
                      : 'descending'
                    : 'none'
                }
              >
                <div className="flex items-center gap-1.5">
                  {col.header}
                  {col.sortable && sortConfig?.key === col.key && (
                    <span className="size-4 flex-shrink-0">
                      {sortConfig.order === 'asc' ? (
                        <ChevronUp className="size-4 text-brand-500" />
                      ) : (
                        <ChevronDown className="size-4 text-brand-500" />
                      )
                    )}
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (selectable ? 1 : 0)} className="px-4 py-12 text-center">
                <div className="flex flex-col items-center gap-3 text-slate-500">
                  {emptyIcon && <div className="text-slate-300">{emptyIcon}</div>}
                  <p className="text-sm">{emptyMessage}</p>
                </div>
              </td>
            </tr>
          ) : (
            data.map((row) => {
              const rowKey = keyAccessor(row);
              const selected = isSelected(row);

              return (
                <tr
                  key={rowKey}
                  className={cn(
                    'transition-colors',
                    hoverable && 'hover:bg-slate-50',
                    striped && 'even:bg-slate-50/50',
                    onRowClick && 'cursor-pointer',
                    selected && 'bg-brand-50/50',
                    bordered && 'border-b border-slate-100'
                  )}
                  onClick={() => onRowClick?.(row)}
                >
                  {selectable && (
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={(e) => {
                          e.stopPropagation();
                          toggleSelect(row);
                        }}
                        className="size-4 rounded border-slate-300 text-brand-500 focus:ring-brand-500"
                        aria-label={`تحديد ${rowKey}`}
                      />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={cn(
                        'px-4 py-3 text-sm text-slate-700',
                        col.align === 'center' && 'text-center',
                        col.align === 'end' && 'text-end',
                        col.cellClassName
                      )}
                    >
                      {col.accessor(row)}
                    </td>
                  ))}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
      {pagination && (
        <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between gap-4">
          <div className="text-sm text-slate-500">
            عرض {pagination.page * pagination.pageSize - pagination.pageSize + 1} إلى{' '}
            {Math.min(pagination.page * pagination.pageSize, pagination.total)} من{' '}
            {pagination.total} نتيجة
          </div>
          <div className="flex items-center gap-2">
            <select
              value={pagination.pageSize}
              onChange={(e) => pagination.onPageSizeChange(Number(e.target.value))}
              className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:border-brand-400 focus:ring-2 focus:ring-brand-400/20 focus:outline-none"
            >
              {[10, 25, 50, 100].map((size) => (
                <option key={size} value={size}>
                  {size} لكل صفحة
                </option>
              ))}
            </select>
            <nav className="flex items-center gap-1" aria-label="التنقل بين الصفحات">
              <button
                onClick={() => pagination.onPageChange(pagination.page - 1)}
                disabled={pagination.page === 1}
                className="p-2 rounded-lg hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="الصفحة السابقة"
              >
                <ChevronDown className="size-5 rotate-180" />
              </button>
              <span className="px-3 text-sm text-slate-600">
                صفحة {pagination.page} من {Math.ceil(pagination.total / pagination.pageSize)}
              </span>
              <button
                onClick={() => pagination.onPageChange(pagination.page + 1)}
                disabled={pagination.page >= Math.ceil(pagination.total / pagination.pageSize)}
                className="p-2 rounded-lg hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="الصفحة التالية"
              >
                <ChevronDown className="size-5" />
              </button>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}