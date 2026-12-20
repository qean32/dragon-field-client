import { useId } from 'react';
import { LogoIcon } from '@/assets/icon';
import { FormActions } from '@/component/ui';

interface Props {
    title: string;
    onConfirm: () => void;
    onClose: () => void;
    confirmLabel?: string;
    cancelLabel?: string;
}

export const ConfirmModal = ({
    title,
    onConfirm,
    onClose,
    confirmLabel = 'Делай',
    cancelLabel = 'Отмена',
}: Props) => {
    const titleId = useId();

    return (
        <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="flex flex-1 justify-between flex-col gap-4"
        >
            <h2
                id={titleId}
                className="wrap-break-word font-display text-lg sm:text-xl"
            >
                {title}
            </h2>
            <LogoIcon />
            <FormActions
                onConfirm={onConfirm}
                onCancel={onClose}
                submitLabel={confirmLabel}
                cancelLabel={cancelLabel}
            />
        </div>
    );
};
