import Link from 'next/link';

import { buttonClasses } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: { href: string; label: string };
}

const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, description, action }) => (
  <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed px-6 py-16 text-center animate-fade-in">
    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-muted text-muted-foreground">{icon}</div>
    <h3 className="text-lg font-semibold">{title}</h3>
    <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>
    {action && (
      <Link href={action.href} className={cn(buttonClasses('primary', 'md'), 'mt-6')}>
        {action.label}
      </Link>
    )}
  </div>
);

export default EmptyState;
