import type { ReactNode } from 'react';
import { cn } from '@/lib/func';
import { Button } from '@/component/ui';

interface FormActionsProps {
    onCancel?: () => void;
    onConfirm?: () => void;
    cancelLabel?: string;
    submitLabel?: string;
    submitVariant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    isSubmitting?: boolean;
    children?: ReactNode;
    className?: string;
}

export const FormActions = ({
    onCancel,
    onConfirm,
    cancelLabel = 'Отмена',
    submitLabel = 'Создать',
    submitVariant = 'secondary',
    isSubmitting = false,
    children,
    className,
}: FormActionsProps) => (
    <div className={cn("mt-auto flex w-full justify-end gap-2 pt-4", className)}>
        {children ?? (
            <>
                <Button
                    variant="ghost"
                    type="button"
                    onClick={onCancel}
                    disabled={isSubmitting}
                    size="sm"
                    className="shrink-0 px-4 py-2"
                >
                    {cancelLabel}
                </Button>
                <Button
                    type="submit"
                    variant={submitVariant}
                    size="sm"
                    onClick={onConfirm}
                    loading={isSubmitting}
                    className="shrink-0 px-5 py-2"
                >
                    {submitLabel}
                </Button>
            </>
        )}
    </div>
);
