import React from 'react';
import { cn } from '@/lib/func';
import { Skeleton } from './skeleton';

interface CardSkeletonProps {
    className?: string;
}

const ROW_WIDTHS = [1, 0.75, 0.6] as const;

export const CardSkeleton: React.FC<CardSkeletonProps> = ({ className }) => (
    <div
        className={cn(
            'group flex flex-col overflow-hidden rounded-2xl border border-border-hover bg-darkness',
            className,
        )}
        aria-hidden="true"
    >
        <div className="flex items-center gap-3 border-b border-border-hover/60 px-5 py-4">
            <Skeleton h="2.75rem" w="2.75rem" className="shrink-0 rounded-xl" />
            <div className="min-w-0 flex-1 space-y-2">
                <Skeleton h="1rem" w="55%" className="rounded-md" />
                <Skeleton h="0.75rem" w="35%" className="rounded-md" />
            </div>
            <Skeleton h="2.25rem" w="4.5rem" className="shrink-0 rounded-lg" />
        </div>

        <div className="space-y-1 p-2">
            {ROW_WIDTHS.map((w, i) => (
                <div
                    key={i}
                    className="flex items-center justify-between gap-2 rounded-lg px-3 py-2"
                >
                    <div className="flex min-w-0 items-center gap-2">
                        <Skeleton
                            h="0.375rem"
                            w="0.375rem"
                            className="shrink-0 rounded-full"
                        />
                        <Skeleton
                            h="0.875rem"
                            w={`${w * 100}%`}
                            className="rounded-md"
                        />
                    </div>
                    <Skeleton
                        h="1.75rem"
                        w="3.5rem"
                        className="shrink-0 rounded-md"
                    />
                </div>
            ))}
        </div>
    </div>
);
