'use client';

import { Minus, Plus } from 'lucide-react';

import { MAX_QUANTITY } from '@/hooks/use-cart';
import { cn } from '@/lib/utils';

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  size?: 'sm' | 'md';
  label?: string;
}

const QuantityStepper: React.FC<QuantityStepperProps> = ({ value, onChange, size = 'md', label = 'Quantity' }) => {
  const btn = cn(
    'flex items-center justify-center rounded-full transition hover:bg-muted disabled:opacity-40 disabled:hover:bg-transparent',
    size === 'sm' ? 'h-7 w-7' : 'h-10 w-10',
  );
  return (
    <div className={cn('inline-flex items-center rounded-full border bg-card', size === 'sm' ? 'p-0.5' : 'p-1')} role="group" aria-label={label}>
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Decrease quantity">
        <Minus size={size === 'sm' ? 14 : 16} />
      </button>
      <span className={cn('text-center font-medium tabular-nums', size === 'sm' ? 'w-6 text-sm' : 'w-8')} aria-live="polite">
        {value}
      </span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= MAX_QUANTITY} aria-label="Increase quantity">
        <Plus size={size === 'sm' ? 14 : 16} />
      </button>
    </div>
  );
};

export default QuantityStepper;
