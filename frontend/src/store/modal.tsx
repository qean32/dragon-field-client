import * as React from 'react';
import { Root } from '@/component/widget/modal';

export type ModalComponent<P = Record<string, unknown>> = React.ComponentType<
    P & { onClose: () => void }
>;

export interface ModalContextValue {
    open: <P>(Component: ModalComponent<P>, props?: P) => void;
    close: (id?: number) => void;
    closeAll: () => void;
}

interface Entry {
    id: number;
    Component: ModalComponent<any>;
    props: Record<string, unknown>;
}

let nextId = 0;

export const ModalContext = React.createContext<ModalContextValue | null>(null);

export const ModalProvider = ({ children }: { children: React.ReactNode }) => {
    const [stack, setStack] = React.useState<Entry[]>([]);

    const open = React.useCallback(<P,>(Component: ModalComponent<P>, props?: P) => {
        setStack((prev) => [
            ...prev,
            {
                id: ++nextId,
                Component,
                props: (props ?? {}) as Record<string, unknown>,
            },
        ]);
    }, []);

    const close = React.useCallback((id?: number) => {
        setStack((prev) => {
            if (id == null) return prev.slice(0, -1);
            return prev.filter((e) => e.id !== id);
        });
    }, []);

    const closeAll = React.useCallback(() => setStack([]), []);

    const value = React.useMemo(
        () => ({ open, close, closeAll }),
        [open, close, closeAll],
    );

    return (
        <ModalContext.Provider value={value}>
            {children}
            {stack.map((entry, index) => (
                <Root
                    key={entry.id}
                    entry={entry}
                    isTop={index === stack.length - 1}
                    onClose={() => close(entry.id)}
                />
            ))}
        </ModalContext.Provider>
    );
};

export const useModal = () => {
    const ctx = React.useContext(ModalContext);
    if (!ctx) throw new Error('useModal must be used within <ModalProvider>');
    return ctx;
};
