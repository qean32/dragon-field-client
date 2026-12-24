import { useId } from 'react';
import { CategoryForm } from '@/component/widget/form/modal/category';
import type { Category } from '@/model';
import { DialogShell } from '@/component/core';

interface Props {
    onClose: () => void;
    onSuccess?: (created: Category) => void;
}

export const CreateCategoryModal = ({ onClose, onSuccess }: Props) => {
    const titleId = useId();

    return (
        <DialogShell
            titleId={titleId}
            title="Новая категория"
            onClose={onClose}
            className="flex h-full min-h-0 flex-1 flex-col gap-4"
        >
            <CategoryForm onClose={onClose} onSuccess={onSuccess} />
        </DialogShell>
    );
};
