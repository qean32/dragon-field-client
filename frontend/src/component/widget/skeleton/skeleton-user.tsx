import React from 'react';
import { cn } from '@/lib/func';
import { Skeleton } from './skeleton';

interface UserCardSkeletonProps {
    className?: string;
}

export const SkeletonUser: React.FC<UserCardSkeletonProps> = ({ className }) => (
    <Skeleton
        h="6rem"
        w="100%"
        className={cn('rounded-2xl bg-border-hover', className)}
        aria-hidden="true"
    />
);
