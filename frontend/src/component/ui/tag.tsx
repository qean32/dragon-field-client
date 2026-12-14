import type * as React from 'react';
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
                    className="ml-0.5 shrink-0 rounded-full p-0.5 hover:bg-black/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                    <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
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
