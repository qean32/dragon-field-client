import { useId } from 'react';
import { CategoryForm } from '@/component/widget/form/modal/category';
import type { Category } from '@/model';

interface Props {
    onClose: () => void;
    onSuccess?: (created: Category) => void;
}

export const CreateCategoryModal = ({ onClose, onSuccess }: Props) => {
    const titleId = useId();

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="flex flex-col gap-4"
        >
            <h2
                id={titleId}
                className="font-display text-lg sm:text-xl"
            >
                Новая категория
            </h2>
            <CategoryForm onClose={onClose} onSuccess={onSuccess} />
        </div>
    );
};
