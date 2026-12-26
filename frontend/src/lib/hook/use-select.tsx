import * as React from 'react';
import { useClickOutside } from '@/lib/hook';

interface UseSelectOptions {
    widthMultiplier?: number;
    offset?: number;
    closeDuration?: number;
}

export const useSelect = ({
    widthMultiplier = 1,
    offset = 8,
    closeDuration = 150,
}: UseSelectOptions = {}) => {
    const [open, setOpen] = React.useState(false);
    const [state, setState] = React.useState<'closed' | 'open'>('closed');

    const triggerRef = React.useRef<HTMLButtonElement>(null);
    const panelRef = React.useRef<HTMLDivElement>(null);

    const closeMenu = React.useCallback(() => {
        setState('closed');
        setTimeout(() => setOpen(false), closeDuration);
    }, [closeDuration]);

    useClickOutside(panelRef, () => closeMenu(), open);

    const toggleMenu = React.useCallback(() => {
        if (open) return closeMenu();

        setOpen(true);
        requestAnimationFrame(() => {
            requestAnimationFrame(() => setState('open'));
        });
    }, [open, closeMenu]);

    const panelProps = React.useMemo(
        () => ({
            ref: panelRef,
            style: {
                top: `calc(100% + ${offset}px)`,
                ...(widthMultiplier === 1
                    ? { left: 0, right: 0 }
                    : {
                        left: 0,
                        width: 'min(600px, calc(100vw - 16px))',
                        maxWidth: 'calc(100vw - 16px)',
                    }),
            },
            'data-state': state,
        }),
        [panelRef, offset, widthMultiplier, state],
    );

    return {
        open,
        state,
        triggerRef,
        panelRef,
        toggleMenu,
        closeMenu,
        panelProps,
    };
};
