import type * as React from 'react';
import { cn } from '@/lib/func';

interface Props extends Omit<React.ComponentProps<'button'>, 'type'> {
    children: React.ReactNode;
    className?: string;
}

export const TextButton = ({ children, className, ...rest }: Props) => (
    <button
        {...rest}
        type="button"
        className={cn(
            'cursor-pointer text-sm text-dragon transition-colors',
            'hover:text-dragon-light',
            'focus-visible:underline focus-visible:outline-none',
            'disabled:cursor-not-allowed disabled:opacity-50',
            className,
        )}
    >
        {children}
    </button>
);
