import { useId } from 'react';
import { FormActions } from '@/component/ui';

const AlertIcon = () => (
    <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-dragon"
        aria-hidden="true"
    >
        <path d="M10 29v-6" />
        <path d="M10 23v-6" />
        <path d="M12 14v2" />
        <path d="M12 8v-2" />
        <path d="M3 3l18 18" />
    </svg>
);

interface Props {
    title: string;
    onConfirm: () => void;
    onClose: () => void;
    confirmLabel?: string;
    cancelLabel?: string;
    variant?: string;
}

export const ConfirmModal = ({
    title,
    onConfirm,
    onClose,
    confirmLabel = 'Подтвердить',
    cancelLabel = 'Отмена',
    variant = 'default',
}: Props) => {
    const titleId = useId();
    const isDanger = variant === 'danger';

    return (
        <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="flex flex-1 flex-col gap-6"
        >
            <div className="flex items-center gap-3">
                <div className="shrink-0 p-2 rounded-lg bg-dragon/10">
                    <AlertIcon />
                </div>
                <div>
                    <h2
                        id={titleId}
                        className="font-display text-lg sm:text-xl text-platinum leading-snug"
                    >
                        {title}
                    </h2>
                    <p className="mt-1 text-sm text-text-secondary">
                        Это действие нельзя отменить.
                    </p>
                </div>
            </div>
            <FormActions
                onConfirm={onConfirm}
                onCancel={onClose}
                submitLabel={confirmLabel}
                cancelLabel={cancelLabel}
                submitVariant={isDanger ? 'danger' : 'secondary'}
                className={isDanger ? 'flex-row-reverse' : undefined}
            />
        </div>
    );
};
