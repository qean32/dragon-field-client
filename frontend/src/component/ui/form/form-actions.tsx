import type { ReactNode } from 'react';
import { Button } from '@/component/ui';

interface FormActionsProps {
    onCancel?: () => void;
    cancelLabel?: string;
    submitLabel?: string;
    isSubmitting?: boolean;
    children?: ReactNode;
}

export const FormActions = ({
    onCancel,
    cancelLabel = 'Отмена',
    submitLabel = 'Создать',
    isSubmitting = false,
    children,
}: FormActionsProps) => (
    <div className="mt-auto flex justify-end gap-2">
        {children ?? (
            <>
                {onCancel && (
                    <Button
                        variant="ghost"
                        type="button"
                        onClick={onCancel}
                        disabled={isSubmitting}
                        className="shrink-0"
                    >
                        {cancelLabel}
                    </Button>
                )}
                <Button
                    type="submit"
                    variant="secondary"
                    size="md"
                    loading={isSubmitting}
                    className="shrink-0"
                >
                    {submitLabel}
                </Button>
            </>
        )}
    </div>
);
