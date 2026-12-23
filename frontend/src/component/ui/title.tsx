import * as React from 'react';
import { cn } from '@/lib/func';

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

interface Props extends React.HTMLAttributes<HTMLHeadingElement> {
    as?: HeadingLevel;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    children: React.ReactNode;
}

const SIZE_STYLES: Record<NonNullable<Props['size']>, string> = {
    xs: 'text-sm sm:text-base 2xl:text-lg',
    sm: 'text-lg sm:text-xl',
    md: 'text-xl sm:text-2xl 2xl:text-3xl',
    lg: 'text-2xl sm:text-3xl 2xl:text-4xl',
    xl: 'text-3xl sm:text-4xl 2xl:text-5xl',
};

export const Title = React.memo(
    ({ className, children, as: Tag = 'h2', size = 'lg', ...rest }: Props) => (
        <Tag
            className={cn('font-semibold leading-tight', SIZE_STYLES[size], className)}
            {...rest}
        >
            {children}
        </Tag>
    ),
);

Title.displayName = 'Title';
