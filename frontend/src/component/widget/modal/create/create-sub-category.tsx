import { useId } from 'react';
import { SubCategoryForm } from '@/component/widget/form/modal/subcategory';
import type { SubCategory } from '@/model';
import { DialogShell } from '@/component/core';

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
        <DialogShell
            titleId={titleId}
            title="Новая подкатегория"
            descriptionId={descriptionId}
            description={categoryName ? `В категории «${categoryName}»` : undefined}
            onClose={onClose}
        >
            <SubCategoryForm
                categoryId={categoryId}
                onClose={onClose}
                onSuccess={onSuccess}
            />
        </DialogShell>
    );
};
