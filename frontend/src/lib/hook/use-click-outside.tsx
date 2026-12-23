import { useEffect, type RefObject } from 'react';

export const useClickOutside = (
    ref: RefObject<HTMLElement | null>,
    handler: (event: MouseEvent | TouchEvent) => void,
    enabled = true,
) => {
    useEffect(() => {
        if (!enabled) return;
        const onPointerDown = (e: PointerEvent) => {
            if (!ref.current || ref.current.contains(e.target as Node)) return;
            handler(e);
        };
        document.addEventListener('pointerdown', onPointerDown);
        return () => document.removeEventListener('pointerdown', onPointerDown);
    }, [ref, handler, enabled]);
};
