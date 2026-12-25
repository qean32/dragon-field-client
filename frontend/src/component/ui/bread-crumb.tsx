import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/func';

interface BreadcrumbItem {
    label: string;
    href?: string;
}

export const BreadCrumbs = ({
    className,
    items: itemsProp,
}: {
    className?: string;
    items?: BreadcrumbItem[];
}) => {
    const { pathname } = useLocation();

    const items = React.useMemo<BreadcrumbItem[]>(() => {
        if (itemsProp?.length) return itemsProp;

        const segments = pathname.split('/').filter(Boolean);
        const crumbs: BreadcrumbItem[] = [{ label: 'Home', href: '/' }];

        let acc = '';
        segments.forEach((segment, i) => {
            acc += `/${segment}`;
            const isLast = i === segments.length - 1;
            crumbs.push({
                label: decodeURIComponent(segment)
                    .replace(/[-_]/g, ' ')
                    .replace(/\b\w/g, (c) => c.toUpperCase()),
                href: isLast ? undefined : acc,
            });
        });

        return crumbs;
    }, [itemsProp, pathname]);

    if (items.length === 0) return null;

    return (
        <nav
            aria-label="breadcrumb"
            className={cn('flex flex-wrap items-center gap-2 text-xs font-medium pt-5', className)}
        >
            {items.map((item, i) => {
                const isLast = i === items.length - 1;
                return (
                    <React.Fragment key={`${item.href ?? 'last'}-${i}`}>
                        {item.href && !isLast ? (
                            <Link
                                to={item.href}
                                className="text-text-muted transition-colors hover:text-text-primary"
                            >
                                {item.label}
                            </Link>
                        ) : (
                            <span
                                className={cn(
                                    'min-w-0 truncate',
                                    isLast ? 'text-text-primary' : 'text-text-muted',
                                )}
                                aria-current={isLast ? 'page' : undefined}
                            >
                                {item.label}
                            </span>
                        )}
                        {!isLast && (
                            <svg
                                width="12"
                                height="12"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="shrink-0 text-border-hover"
                                aria-hidden="true"
                            >
                                <path d="M9 18l6-6-6-6" />
                            </svg>
                        )}
                    </React.Fragment>
                );
            })}
        </nav>
    );
};
