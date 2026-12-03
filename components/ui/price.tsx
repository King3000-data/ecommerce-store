import { cn, formatPrice } from '@/lib/utils';

interface PriceProps {
  value: string | number;
  className?: string;
}

const Price: React.FC<PriceProps> = ({ value, className }) => (
  <span className={cn('font-semibold tabular-nums', className)}>{formatPrice(value)}</span>
);

export default Price;
