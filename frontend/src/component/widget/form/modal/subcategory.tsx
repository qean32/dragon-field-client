import { FormProvider } from 'react-hook-form';
import { FormActions, TextInput } from '@/component/ui';
import { useMyForm } from '@/lib/hook';
import { categoryService } from '@/service';
import { handleRequest, toast_, cn } from '@/lib/func';
import { CategorySchema, type SubCategory, type SubCategoryFormSchema } from '@/model';
import { useCategories } from '@/store';
import { modeEnum } from '@/config';

const subCategorySchema = CategorySchema.pick({ name: true });

type Mode = (typeof modeEnum)['create'] | (typeof modeEnum)['update'];

interface Props {
    mode?: Mode;
    subId?: number;
    categoryId?: number;
    defaultValues?: Partial<SubCategoryFormSchema>;
    onClose: () => void;
    onSuccess?: (sub: SubCategory) => void;
    className?: string;
}

export const SubCategoryForm = ({
    mode = modeEnum.create,
    subId,
    categoryId,
    defaultValues,
    onClose,
    onSuccess,
    className,
}: Props) => {
    const { refetch } = useCategories();

    const { form, submitHandler } = useMyForm<SubCategoryFormSchema>({
        schema: subCategorySchema,
        defaultValues,
        submitCallBack: async (data) => {
            await handleRequest({
                data,
                fetch: (d) =>
                    mode === modeEnum.update
                        ? categoryService.updateSub(subId!, d.name)
                        : categoryService.createSub(categoryId!, d.name),
                callback: (result) => {
                    toast_(
                        mode === modeEnum.update
                            ? 'Подкатегория обновлена'
                            : 'Подкатегория создана',
                    );
                    onSuccess?.(result);
                    onClose();
                    refetch();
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
