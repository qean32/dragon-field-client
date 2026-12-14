import { useId } from 'react';
import { SubCategoryForm } from '@/component/widget/form/modal/subcategory-form';
import type { SubCategory } from '@/model';

interface Props {
    categoryId: number;
    categoryName?: string;
    onClose: () => void;
    onSuccess?: (created: SubCategory) => void;
}

export const CreateSubCategoryModal = ({
    categoryId,
    categoryName,
    onClose,
    onSuccess,
}: Props) => {
    const titleId = useId();
    const descriptionId = useId();

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={categoryName ? descriptionId : undefined}
            className="flex flex-col gap-4"
        >
            <div className="flex flex-col gap-1">
                <h2
                    id={titleId}
                    className="font-display text-lg sm:text-xl"
                >
                    Новая подкатегория
                </h2>
                {categoryName && (
                    <p
                        id={descriptionId}
                        className="text-sm text-text-secondary"
                    >
                        В категории «{categoryName}»
                    </p>
                )}
            </div>
            <SubCategoryForm
                categoryId={categoryId}
                onClose={onClose}
                onSuccess={onSuccess}
            />
        </div>
    );
};
