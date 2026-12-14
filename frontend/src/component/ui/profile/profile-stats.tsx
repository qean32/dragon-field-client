import * as React from 'react';
import { cn } from '@/lib/func';

interface StatItem {
    id?: string;
    label: React.ReactNode;
    value: number | string;
}

interface Props {
    items: StatItem[];
    className?: string;
    'aria-label'?: string;
}

export const ProfileStats = ({ items, className, 'aria-label': ariaLabel }: Props) => {
    if (!items.length) return null;

    return (
        <div
            role="list"
            aria-label={ariaLabel}
            className={cn('flex flex-wrap items-center gap-x-6 gap-y-2 text-sm', className)}
        >
            {items.map((item, idx) => (
                <span
                    key={item.id ?? (typeof item.label === 'string' ? item.label : idx)}
                    role="listitem"
                    className="text-text-secondary"
                >
                    <span className="font-semibold text-text-primary">
                        {typeof item.value === 'number'
                            ? item.value.toLocaleString('ru-RU')
                            : item.value}
                    </span>{' '}
                    {item.label}
                </span>
            ))}
        </div>
    );
};
