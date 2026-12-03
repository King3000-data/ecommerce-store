import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface Crumb {
  href?: string;
  label: string;
}

export const Breadcrumbs = ({ items }: { items: Crumb[] }) => (
  <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
    <ol className="flex flex-wrap items-center gap-1">
      {items.map((item, i) => (
        <li key={item.label} className="flex items-center gap-1">
          {i > 0 && <ChevronRight size={14} aria-hidden />}
          {item.href ? (
            <Link href={item.href} className="transition hover:text-foreground">
              {item.label}
            </Link>
          ) : (
            <span aria-current="page" className="text-foreground">
              {item.label}
            </span>
          )}
        </li>
      ))}
    </ol>
  </nav>
);

interface PageHeaderProps {
  title: string;
  description?: string;
  crumbs: Crumb[];
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, description, crumbs }) => (
  <div className="py-10">
    <Breadcrumbs items={crumbs} />
    <h1 className="mt-4 font-display text-5xl tracking-tight sm:text-6xl">{title}</h1>
    {description && <p className="mt-3 max-w-2xl text-muted-foreground">{description}</p>}
  </div>
);

export default PageHeader;
