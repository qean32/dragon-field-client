import type { ReactNode } from 'react';
import { Title } from './title';

interface PageHeaderProps {
    title: string;
    description?: string;
    actions?: ReactNode;
    className?: string;
}

export function PageHeader({
    title,
    description,
    actions,
    className = 'flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between',
}: PageHeaderProps) {
    return (
        <div className={className}>
            <div>
                <Title
                    as="h1"
                    size="xl"
                    className="font-bold tracking-tight text-platinum"
                >
                    {title}
                </Title>
                {description && (
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-text-secondary">
                        {description}
                    </p>
                )}
            </div>
            {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
    );
}
