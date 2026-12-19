import * as React from 'react';
import { create } from 'zustand';

export type ModalComponent<P = Record<string, unknown>> = React.ComponentType<
    P & { onClose: () => void }
>;

interface Entry {
    id: number;
    Component: ModalComponent<any>;
    props: Record<string, unknown>;
}

interface ModalState {
    stack: Entry[];
    open: <P>(Component: ModalComponent<P>, props?: P) => void;
    close: (id?: number) => void;
    closeAll: () => void;
}

let nextId = 0;

export const useModalStore = create<ModalState>((set) => ({
    stack: [],

    open: (Component, props) =>
        set((state) => ({
            stack: [
                ...state.stack,
                {
                    id: ++nextId,
                    Component,
                    props: (props ?? {}) as Record<string, unknown>,
                },
            ],
        })),

    close: (id) =>
        set((state) => {
            if (id == null) return { stack: state.stack.slice(0, -1) };
            return { stack: state.stack.filter((e) => e.id !== id) };
        }),

    closeAll: () => set({ stack: [] }),
}));

export const useModal = () => useModalStore();
