import * as React from 'react';
import { cn } from '@/lib/func';
import { LogoIcon } from '@/assets/icon';

type LogoSize = 'icon-sm' | 'icon-md' | 'icon-lg' | 'icon-2xl' | 'icon-3xl';

interface Props {
    className?: string;
    size?: LogoSize;
    alt?: string;
}

const SIZE_CLASSES: Record<LogoSize, string> = {
    'icon-sm': 'w-5 h-5 sm:w-6 sm:h-6',
    'icon-md': 'w-7 h-7 sm:w-8 sm:h-8',
    'icon-lg': 'w-10 h-10 sm:w-12 sm:h-12',
    'icon-2xl': 'w-14 h-14 sm:w-16 sm:h-16 2xl:w-20 2xl:h-20',
    'icon-3xl': 'w-28 h-28 sm:w-36 sm:h-36 2xl:w-44 2xl:h-44',
};

export const Logo: React.FC<Props> = ({
    className,
    size = 'icon-md',
    alt = 'Логотип',
}) => (
    <LogoIcon
        className={cn(SIZE_CLASSES[size], className)}
        role="img"
        aria-label={alt}
    />
);
