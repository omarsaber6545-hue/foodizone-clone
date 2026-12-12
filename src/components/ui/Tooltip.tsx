'use client';

import { useState, useRef, useEffect, Fragment } from 'react';
import { cn } from '@/lib/utils';

export interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactElement;
  position?: 'top' | 'bottom' | 'left' | 'right';
  offset?: number;
  delay?: number;
  className?: string;
}

export function Tooltip({
  content,
  children,
  position = 'top',
  offset = 8,
  delay = 200,
  className,
}: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const tooltipRef = useRef<HTMLDivElement>(null);
  const childRef = useRef<HTMLElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout>();

  const positions = {
    top: { top: 'bottom', left: 'left', transform: 'translateX(-50%) translateY(-8px)' },
    bottom: { top: 'top', left: 'left', transform: 'translateX(-50%) translateY(8px)' },
    left: { top: 'top', left: 'right', transform: 'translateY(-50%) translateX(-8px)' },
    right: { top: 'top', left: 'left', transform: 'translateY(-50%) translateX(8px)' },
  };

  const updatePosition = () => {
    if (!childRef.current || !tooltipRef.current) return;

    const childRect = childRef.current.getBoundingClientRect();
    const tooltipRect = tooltipRef.current.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    let top = 0;
    let left = 0;

    switch (position) {
      case 'top':
        top = childRect.top - tooltipRect.height - offset;
        left = childRect.left + childRect.width / 2 - tooltipRect.width / 2;
        break;
      case 'bottom':
        top = childRect.bottom + offset;
        left = childRect.left + childRect.width / 2 - tooltipRect.width / 2;
        break;
      case 'left':
        top = childRect.top + childRect.height / 2 - tooltipRect.height / 2;
        left = childRect.left - tooltipRect.width - offset;
        break;
      case 'right':
        top = childRect.top + childRect.height / 2 - tooltipRect.height / 2;
        left = childRect.right + offset;
        break;
    }

    // Keep within viewport
    if (left < 8) left = 8;
    if (left + tooltipRect.width > viewportWidth - 8) left = viewportWidth - tooltipRect.width - 8;
    if (top < 8) top = 8;
    if (top + tooltipRect.height > viewportHeight - 8) top = viewportHeight - tooltipRect.height - 8;

    setTooltipPosition({ top, left });
  };

  const showTooltip = () => {
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true);
      setTimeout(updatePosition, 0);
    }, delay);
  };

  const hideTooltip = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsVisible(false);
  };

  useEffect(() => {
    if (isVisible) {
      updatePosition();
      window.addEventListener('scroll', updatePosition);
      window.addEventListener('resize', updatePosition);
    }
    return () => {
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
    };
  }, [isVisible]);

  const enhancedChildren = React.cloneElement(children as React.ReactElement, {
    ref: childRef,
    onMouseEnter: showTooltip,
    onMouseLeave: hideTooltip,
    onFocus: showTooltip,
    onBlur: hideTooltip,
    'aria-describedby': isVisible ? 'tooltip' : undefined,
  });

  return (
    <Fragment>
      {enhancedChildren}
      {isVisible && (
        <div
          ref={tooltipRef}
          id="tooltip"
          role="tooltip"
          className={cn(
            'fixed z-50 px-3 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg shadow-lg',
            'animate-fade-in',
            'max-w-xs',
            className
          )}
          style={{ top: tooltipPosition.top, left: tooltipPosition.left }}
        >
          {content}
          <div
            className="absolute"
            style={{
              [positions[position].top]: '-4px',
              [positions[position].left]: '50%',
              transform: positions[position].transform,
              borderWidth: '4px',
              borderStyle: 'solid',
              borderColor: 'transparent',
              [position === 'top' && 'borderBottomColor']: 'rgb(15 23 42)',
              [position === 'bottom' && 'borderTopColor']: 'rgb(15 23 42)',
              [position === 'left' && 'borderRightColor']: 'rgb(15 23 42)',
              [position === 'right' && 'borderLeftColor']: 'rgb(15 23 42)',
            }}
          />
        </div>
      )}
    </Fragment>
  );
}