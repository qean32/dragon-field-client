import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { Root } from '@/component/widget/modal';

export type ModalComponent<P = any> = React.ComponentType<P & { onClose: () => void }>;

export interface ModalContextValue {
    open: <P>(Component: ModalComponent<P>, props?: P) => void;
    close: () => void;
    closeAll: () => void;
}

interface Entry {
    id: number;
    Component: ModalComponent<any>;
    props: Record<string, unknown>;
}

let nextId = 0;

export const ModalContext = createContext<ModalContextValue | null>(null);

export const ModalProvider = ({ children }: { children: ReactNode }) => {
    const [stack, setStack] = useState<Entry[]>([]);

    const open = useCallback(<P,>(Component: ModalComponent<P>, props?: P) => {
        setStack((prev) => [...prev, { id: ++nextId, Component, props: (props ?? {}) as Record<string, unknown> }]);
    }, []);

    const close = useCallback(() => {
        setStack((prev) => prev.slice(0, -1));
    }, []);

    const closeAll = useCallback(() => setStack([]), []);

    const value = useMemo(() => ({ open, close, closeAll }), [open, close, closeAll]);

    return (
        <ModalContext.Provider value={value}>
            {children}
            {stack.map((entry, index) => (
                <Root
                    key={entry.id}
                    entry={entry}
                    isTop={index === stack.length - 1}
                    onClose={close}
                />
            ))}
        </ModalContext.Provider>
    );
};

export const useModal = () => {
    const ctx = useContext(ModalContext);
    if (!ctx) throw new Error('useModal must be used within <ModalProvider>');
    return ctx;
};

