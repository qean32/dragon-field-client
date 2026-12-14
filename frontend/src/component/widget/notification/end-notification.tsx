import React from 'react';
import { cn } from '@/lib/func';

interface Props {
    className?: string;
}

export const EndNotification: React.FC<Props> = ({ className }) => {
    return (
        <p
            role="status"
            aria-live="polite"
            className={cn('pt-4 text-center text-text-muted', className)}
        >
            Конец
        </p>
    );
};
