import React from 'react';
import { cn, getBetweenNumber } from '@/lib/func';
import { Logo } from '@/component/ui';
import { useBoolean } from '@/lib/hook';
import { tip } from '@/config';
import { Portal } from '@/component/core';

interface Props {
    infinity?: boolean;
    duration?: number;
}

export const GlobalLoading: React.FC<Props> = ({
    infinity = false,
    duration = 2000,
}) => {
    const { boolean: visible, off } = useBoolean(true);

    const [phrase] = React.useState(
        () => tip?.[getBetweenNumber(0, (tip?.length ?? 1) - 1)] ?? tip?.[0] ?? '',
    );

    React.useEffect(() => {
        if (infinity) return;
        const timer = setTimeout(off, duration);
        return () => clearTimeout(timer);
    }, [off, duration, infinity]);

    if (infinity) return null;
    if (!visible) return null;

    return (
        <Portal>
            <div
                role="status"
                aria-live="polite"
                className={cn(
                    'fixed inset-0 z-100 flex flex-col items-center justify-center gap-7',
                    'bg-dark',
                    'transition-opacity duration-300',
                )}
            >
                <Logo size="icon-2xl" />
                <p className="max-w-[min(33%,20rem)] text-center text-base text-dragon-text-primary">
                    {phrase}
                </p>
            </div>
        </Portal>
    );
};
