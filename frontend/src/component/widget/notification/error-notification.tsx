import React from 'react';
import { cn } from '@/lib/func';

interface ErrorStateProps {
    className?: string;
    title?: string;
    message: string;
    onRetry?: () => void;
    retryLabel?: string;
}

export const ErrorNotification: React.FC<ErrorStateProps> = ({
    className,
    title,
    message,
    onRetry = window.location.reload,
    retryLabel = 'Повторить',
}) => {
    return (
        <div
            role="alert"
            className={cn('py-10 text-center', className)}
        >
            {title && (
                <h2 className="text-xl font-semibold text-platinum">
                    {title}
                </h2>
            )}
            <div className="mt-8 flex flex-col items-center gap-3">
                <p className="text-dragon">{message}</p>
                <button
                    type="button"
                    onClick={onRetry}
                    className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-dragon-text-primary outline-2 outline-dragon/70 transition-colors hover:bg-dragon/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dragon focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                    {retryLabel}
                </button>
            </div>
        </div>
    );
};
