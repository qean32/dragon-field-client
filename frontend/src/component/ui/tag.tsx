import type * as React from 'react';
import { CloseIcon } from '@/assets/icon';
import { cn } from '@/lib/func';

interface Props {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
    onRemove?: () => void;
    title?: string;
}

export const Tag = ({ children, className, onClick, onRemove, title }: Props) => {
    const base = cn(
        'inline-flex items-center gap-1 rounded-md bg-dragon px-3 py-1 text-xs font-medium text-white',
        'max-w-full',
        onClick && 'cursor-pointer transition-opacity hover:opacity-90',
        className,
    );

    const content = (
        <>
            <span className="truncate">{children}</span>
            {onRemove && (
                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        onRemove();
                    }}
                    aria-label="Удалить тег"
                    className="ml-0.5 shrink-0 rounded-full p-0.5 hover:bg-black/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                    <CloseIcon aria-hidden="true" />
                </button>
            )}
        </>
    );

    if (onClick) {
        return (
            <button
                type="button"
                onClick={onClick}
                title={title}
                className={cn(base, 'text-left')}
            >
                {content}
            </button>
        );
    }

    return (
        <span title={title} className={base}>
            {content}
        </span>
    );
};
