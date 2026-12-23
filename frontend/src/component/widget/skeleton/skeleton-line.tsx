import React from 'react';
import { cn } from '@/lib/func';
import { Skeleton } from './skeleton';

interface SkeletonLineProps {
    className?: string;
    count?: number;
    h?: string | number;
    w?: string | number;
    gap?: string | number;
}

export const SkeletonLine: React.FC<SkeletonLineProps> = ({
    className,
    count = 3,
    h = '1rem',
    w = '100%',
    gap = '0.5rem',
}) => (
    <div
        aria-hidden="true"
        className={cn('flex flex-col', className)}
        style={{ gap }}
    >
        {Array.from({ length: count }, (_, i) => (
            <Skeleton
                key={i}
                h={h}
                w={i === count - 1 ? '60%' : w}
                aria-hidden="true"
            />
        ))}
    </div>
);
