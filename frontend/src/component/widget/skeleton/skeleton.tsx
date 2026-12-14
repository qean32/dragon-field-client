import React from 'react';
import { cn } from '@/lib/func';

interface SkeletonProps {
    className?: string;
    h?: string | number;
    w?: string | number;
}

export const Skeleton: React.FC<SkeletonProps> = ({
    className,
    h = '1rem',
    w = '100%',
}) => (
    <div
        aria-hidden="true"
        className={cn('skeleton animate-pulse rounded-md bg-dark-secondary', className)}
        style={{ height: h, width: w }}
    />
);
