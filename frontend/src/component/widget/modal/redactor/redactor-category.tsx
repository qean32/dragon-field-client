import { useId } from 'react';
import { useGetRequest } from '@/lib/hook';
import type { Category } from '@/model';
import { modeEnum } from '@/config';
import { CategoryForm } from '@/component/widget/form/modal/category';
import { categoryService } from '@/service';
import { DialogShell } from '@/component/core';

type Mode = (typeof modeEnum)['create'] | (typeof modeEnum)['update'];

interface Props {
    mode: Mode;
    onClose: () => void;
    onSuccess?: (category: Category) => void;
    categoryId?: number;
}

export const RedactorCategoryModal = (props: Props) => {
    const { mode, onClose, onSuccess } = props;
    const titleId = useId();

    const categoryId = mode === modeEnum.update ? props.categoryId : undefined;

    const { result: category, loading } = useGetRequest<{ id: number }, Category>({
        fetch: (d) => categoryService.get(d.id),
        params: { id: categoryId! },
        enabled: mode === modeEnum.update,
    });

    if (mode === modeEnum.update && (loading || !category)) {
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
    console.log(category)

    return (
        <DialogShell
            titleId={titleId}
            title={mode === modeEnum.update ? 'Редактирование категории' : 'Новая категория'}
            onClose={onClose}
            className="flex h-full min-h-0 flex-1 flex-col gap-4"
        >
            <CategoryForm
                mode={mode}
                categoryId={categoryId}
                defaultValues={
                    mode === modeEnum.update && category
                        ? {
                            name: category.name,
                            attributePatternId: category.attributePattern?.id ?? null,
                        }
                        : undefined
                }
                onSuccess={onSuccess}
                onClose={onClose}
            />
        </DialogShell>
    );
};
