import { useId } from 'react';
import { useGetRequest } from '@/lib/hook';
import { SubCategoryForm } from '@/component/widget/form/modal/subcategory';
import type { SubCategory } from '@/model';
import { DialogShell } from '@/component/core';
import { modeEnum } from '@/config';
import { categoryService } from '@/service';

type Mode = (typeof modeEnum)['create'] | (typeof modeEnum)['update'];

interface Props {
    mode?: Mode;
    categoryId: number;
    categoryName?: string;
    subId?: number;
    onClose: () => void;
    onSuccess?: (sub: SubCategory) => void;
}

export const RedactorSubCategoryModal = ({
    mode = modeEnum.create,
    categoryId,
    categoryName,
    subId,
    onClose,
    onSuccess,
}: Props) => {
    const titleId = useId();
    const descriptionId = useId();

    const isUpdate = mode === modeEnum.update;

    const { result: sub, loading } = useGetRequest<{ id: number }, SubCategory>({
        fetch: (d) => categoryService.getSub(d.id),
        params: { id: subId! },
        enabled: isUpdate,
    });

    if (isUpdate && (loading || !sub)) {
        return (
            <div
                role="status"
                aria-live="polite"
                className="flex items-center justify-center py-10 text-text-secondary"
            >
                Загрузка…
            </div>
        );
    }

    return (
        <DialogShell
            titleId={titleId}
            title={isUpdate ? 'Редактирование подкатегории' : 'Новая подкатегория'}
            descriptionId={descriptionId}
            description={categoryName ? `В категории «${categoryName}»` : undefined}
            onClose={onClose}
        >
            <SubCategoryForm
                mode={mode}
                subId={subId}
                categoryId={categoryId}
                defaultValues={isUpdate && sub ? { name: sub.name } : undefined}
                onClose={onClose}
                onSuccess={onSuccess}
            />
        </DialogShell>
    );
};
