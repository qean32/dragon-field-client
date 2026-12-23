// src/component/ModalHost.tsx
import * as React from 'react';
import { Root } from '@/component/widget/modal';
import { useModalStore } from '@/store';

export const ModalHost: React.FC = () => {
    const stack = useModalStore((s) => s.stack);
    const close = useModalStore((s) => s.close);

    if (stack.length === 0) return null;

    return (
        <>
            {stack.map((entry, index) => (
                <Root
                    key={entry.id}
                    entry={entry}
                    isTop={index === stack.length - 1}
                    onClose={() => close(entry.id)}
                />
            ))}
        </>
    );
};
