"use client";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className = "" }: BreadcrumbsProps) {
  return (
    <nav className={`flex items-center gap-sm text-sm ${className}`}>
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-sm">
          {item.href ? (
            <a
              href={item.href}
              className="text-primary-600 hover:text-primary-700 hover:underline font-medium"
            >
              {item.label}
            </a>
          ) : (
            <span className="text-text-gray font-medium">{item.label}</span>
          )}
          {index < items.length - 1 && (
            <span className="text-neutral-400">/</span>
          )}
        </div>
      ))}
    </nav>
  );
}
