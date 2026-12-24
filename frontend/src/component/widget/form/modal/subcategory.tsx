import { FormProvider } from 'react-hook-form';
import { FormActions, TextInput } from '@/component/ui';
import { useMyForm } from '@/lib/hook';
import { categoryService } from '@/service';
import { handleRequest, toast_, cn } from '@/lib/func';
import { CategorySchema, type SubCategory, type SubCategoryFormSchema } from '@/model';

const subCategorySchema = CategorySchema.pick({ name: true });

interface Props {
    categoryId: number;
    onClose: () => void;
    onSuccess?: (created: SubCategory) => void;
    className?: string;
}

export const SubCategoryForm = ({ categoryId, onClose, onSuccess, className }: Props) => {
    const { form, submitHandler } = useMyForm<SubCategoryFormSchema>({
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
                className={cn('flex flex-1 flex-col gap-4', className)}
            >
                <TextInput
                    name="name"
                    type="text"
                    noError
                    label="Название подкатегории"
                    placeholder="Например: Маги"
                    maxLength={60}
                />
                <FormActions onCancel={onClose} />
            </form>
        </FormProvider>
    );
};
