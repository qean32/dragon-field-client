import { FormProvider } from 'react-hook-form';
import { FormActions, TextInput } from '@/component/ui';
import { useMyForm } from '@/lib/hook';
import { categorySchema } from '@/model';
import { categoryService } from '@/service';
import { handleRequest, toast_, cn } from '@/lib/func';
import type { SubCategory, subCategoryFormSchema } from '@/model';

const subCategorySchema = categorySchema.pick({ name: true });

interface Props {
    categoryId: number;
    onClose: () => void;
    onSuccess?: (created: SubCategory) => void;
    className?: string;
}

export const SubCategoryForm = ({ categoryId, onClose, onSuccess, className }: Props) => {
    const { form, submitHandler } = useMyForm<subCategoryFormSchema>({
        schema: subCategorySchema,
        submitCallBack: async (data) => {
            await handleRequest({
                data,
                fetch: (d) => categoryService.createSub(categoryId, d.name),
                callback: (created) => {
                    toast_('Подкатегория создана');
                    onSuccess?.(created);
                    onClose();
                },
            });
        },
    });

    return (
        <FormProvider {...form}>
            <form
                onSubmit={submitHandler}
                noValidate
                className={cn('flex flex-1 flex-col gap-2', className)}
            >
                <TextInput
                    name="name"
                    type="text"
                    label="Название подкатегории"
                    placeholder="Например: Маги"
                    maxLength={60}
                />

                <FormActions />
            </form>
        </FormProvider>
    );
};
