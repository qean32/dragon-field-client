import type * as React from 'react';
import { cn } from '@/lib/func';

interface Props {
    children: React.ReactNode;
    className?: string;
    level?: 2 | 3 | 4;
    id?: string;
}

export const FormSectionTitle = ({ children, className, level = 2, id }: Props) => {
    const Tag = `h${level}` as const;

    return (
        <div className={cn('flex items-center gap-2', className)}>
            <span className="h-1 w-4 rounded-full bg-dragon-magic" aria-hidden="true" />
            <Tag
                id={id}
                className="text-xs font-bold uppercase tracking-wider text-smoke-muted"
            >
                {children}
            </Tag>
        </div>
    );
};
