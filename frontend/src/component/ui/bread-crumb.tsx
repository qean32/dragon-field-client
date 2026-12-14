import * as React from 'react';
import { Link, useMatches } from 'react-router-dom';
import { cn } from '@/lib/func';

interface BreadcrumbItem {
    label: string;
    href?: string;
}

// Если используете react-router v6.4+ с handle на маршрутах,
// можно брать label из handle:
// {
//   path: 'products/:id',
//   handle: { breadcrumb: 'Товар' },
//   element: <ProductPage />,
// }

export const BreadCrumbs = ({
    className,
    items: itemsProp,
}: {
    className?: string;
    items?: BreadcrumbItem[];
}) => {
    const matches = useMatches();

    const items = React.useMemo<BreadcrumbItem[]>(() => {
        if (itemsProp?.length) return itemsProp;

        const crumbs: BreadcrumbItem[] = [];

        for (const match of matches) {
            const handle = match.handle as { breadcrumb?: string } | undefined;
            const label = handle?.breadcrumb;

            if (!label) continue;

            crumbs.push({
                label,
                href: match.pathname !== window.location.pathname ? match.pathname : undefined,
            });
        }

        return crumbs;
    }, [itemsProp, matches]);

    if (items.length === 0) return null;

    return (
        <nav
            aria-label="breadcrumb"
            className={cn('flex flex-wrap items-center gap-2 text-xs font-medium', className)}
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
