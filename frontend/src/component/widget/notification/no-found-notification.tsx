import React from 'react';
import { cn } from '@/lib/func';
import { LogoIcon } from '@/assets/icon';

interface Props {
    className?: string;
    message?: string;
}

export const NoFoundNotification: React.FC<Props> = ({ className, message = "Ничего не нашел!" }) => {
    return (
        <div
            className={cn(
                'flex flex-1 flex-col items-center justify-center gap-8',
                className,
            )}
        >
            <LogoIcon />
            <p className="text-sm font-medium text-smoke-muted">{message}</p>
        </div>
    );
};
