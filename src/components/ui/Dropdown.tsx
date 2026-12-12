'use client';

import { useState, useRef, useEffect, Fragment } from 'react';
import { cn } from '@/lib/utils';
import { Button } from './Button';
import { ChevronDown, Check } from 'lucide-react';

export interface DropdownItem {
  label: string;
  value: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  danger?: boolean;
  divider?: boolean;
  shortcut?: string;
}

export interface DropdownProps {
  trigger: React.ReactNode;
  items: DropdownItem[];
  onSelect: (value: string, item: DropdownItem) => void;
  align?: 'start' | 'end' | 'center';
  side?: 'bottom' | 'top' | 'left' | 'right';
  offset?: number;
  closeOnSelect?: boolean;
  className?: string;
}

export function Dropdown({
  trigger,
  items,
  onSelect,
  align = 'end',
  side = 'bottom',
  offset = 4,
  closeOnSelect = true,
  className,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        if (triggerRef.current && !triggerRef.current.contains(e.target as Node)) {
          setIsOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleItemClick = (item: DropdownItem) => {
    if (item.disabled || item.divider) return;
    onSelect(item.value, item);
    if (closeOnSelect) setIsOpen(false);
  };

  const alignClasses = {
    start: 'start-0',
    end: 'end-0',
    center: 'start-1/2 -translate-x-1/2',
  };

  const sideClasses = {
    bottom: 'top-full mt-1',
    top: 'bottom-full mb-1',
    left: 'end-full mr-1',
    right: 'start-full ml-1',
  };

  return (
    <div className={cn('relative inline-block', className)}>
      <div ref={triggerRef}>
        {typeof trigger === 'object' && 'props' in trigger && trigger.props.onClick
          ? React.cloneElement(trigger as React.ReactElement, {
              onClick: (e: React.MouseEvent) => {
                e.stopPropagation();
                setIsOpen(!isOpen);
                trigger.props.onClick(e);
              },
              ref: triggerRef,
            })
          : React.cloneElement(trigger as React.ReactElement, {
              onClick: (e: React.MouseEvent) => {
                e.stopPropagation();
                setIsOpen(!isOpen);
              },
              ref: triggerRef,
            })}
      </div>

      {isOpen && (
        <Fragment>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div
            ref={dropdownRef}
            className={cn(
              'fixed z-50 min-w-[200px] bg-white rounded-xl border border-slate-200 shadow-lg',
              'animate-slide-in',
              'py-1',
              sideClasses[side],
              alignClasses[align]
            )}
            role="menu"
            aria-orientation="vertical"
          >
            {items.map((item, index) => (
              item.divider ? (
                <div key={index} className="h-px bg-slate-100 my-1" role="separator" />
              ) : (
                <button
                  key={item.value}
                  onClick={() => handleItemClick(item)}
                  disabled={item.disabled}
                  role="menuitem"
                  tabIndex={-1}
                  className={cn(
                    'w-full px-4 py-2.5 text-start text-sm transition-colors',
                    'hover:bg-slate-50 focus:bg-slate-50 focus:outline-none',
                    item.disabled && 'opacity-50 cursor-not-allowed',
                    item.danger && 'text-red-600 hover:bg-red-50',
                    !item.danger && 'text-slate-700'
                  )}
                >
                  <div className="flex items-center gap-3">
                    {item.icon && <span className="size-4 flex-shrink-0">{item.icon}</span>}
                    <span className="flex-1">{item.label}</span>
                    {item.shortcut && (
                      <kbd className="px-1.5 py-0.5 text-xs text-slate-400 bg-slate-100 rounded">
                        {item.shortcut}
                      </kbd>
                    )}
                  </div>
                </button>
              )
            ))}
          </div>
        </Fragment>
      )}
    </div>
  );
}

export interface SelectDropdownProps {
  value: string;
  placeholder?: string;
  items: DropdownItem[];
  onChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
  leftIcon?: React.ReactNode;
}

export function SelectDropdown({
  value,
  placeholder,
  items,
  onChange,
  disabled,
  className,
  leftIcon,
}: SelectDropdownProps) {
  const selectedItem = items.find((i) => i.value === value);

  return (
    <Dropdown
      trigger={
        <Button
          variant="outline"
          className={cn('w-full justify-between', className)}
          disabled={disabled}
          leftIcon={leftIcon}
          rightIcon={<ChevronDown className="size-4" />}
        >
          {selectedItem ? selectedItem.label : placeholder || 'اختر...'}
        </Button>
      }
      items={items}
      onSelect={(val) => onChange(val)}
      align="end"
    />
  );
}

export interface ActionDropdownProps {
  actions: DropdownItem[];
  className?: string;
}

export function ActionDropdown({ actions, className }: ActionDropdownProps) {
  return (
    <Dropdown
      trigger={
        <Button variant="ghost" size="icon" className={className}>
          <ChevronDown className="size-5" />
        </Button>
      }
      items={actions}
      onSelect={(val, item) => {}}
      align="end"
      side="bottom"
    />
  );
}