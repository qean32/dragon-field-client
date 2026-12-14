import { useEffect, useId, useRef } from 'react';
import { LogoIcon } from '@/assets/icon';
import { Button } from '@/component/ui';

interface Props {
    title: string;
    onConfirm: () => void;
    onClose: () => void;
}

export const ConfirmModal = ({ title, onConfirm, onClose }: Props) => {
    const titleId = useId();
    const cancelRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        cancelRef.current?.focus();

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    return (
        <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="flex flex-col gap-4"
        >
            <h2
                id={titleId}
                className="wrap-break-word font-display text-lg sm:text-xl"
            >
                {title}
            </h2>
            <LogoIcon />
            <div className="flex flex-wrap justify-end gap-2">
                <Button
                    ref={cancelRef}
                    variant="ghost"
                    type="button"
                    onClick={onClose}
                >
                    Отмена
                </Button>
                <Button variant="danger" type="button" onClick={onConfirm}>
                    Делай
                </Button>
            </div>
        </div>
    );
};
