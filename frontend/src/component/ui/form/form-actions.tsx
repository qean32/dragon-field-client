import type { ReactNode } from 'react';
import { Button } from '@/component/ui';

interface FormActionsProps {
    onCancel?: () => void;
    onConfirm?: () => void;
    cancelLabel?: string;
    submitLabel?: string;
    isSubmitting?: boolean;
    children?: ReactNode;
}

export const FormActions = ({
    onCancel,
    onConfirm,
    cancelLabel = 'Отмена',
    submitLabel = 'Создать',
    isSubmitting = false,
    children,
}: FormActionsProps) => (
    <div className="mt-auto flex gap-2">
        {children ?? (
            <>
                <Button
                    variant="ghost"
                    type="button"
                    onClick={onCancel}
                    disabled={isSubmitting}
                    className="shrink-0 w-2/3"
                >
                    {cancelLabel}
                </Button>
                <Button
                    type="submit"
                    variant="secondary"
                    size="md"
                    onClick={onConfirm}
                    loading={isSubmitting}
                    className="shrink-0 w-1/3"
                >
                    {submitLabel}
                </Button>
            </>
        )}
    </div>
);
