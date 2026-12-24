import { FormProvider } from 'react-hook-form';
import { FormActions, SelectAttributePattern, TextInput } from '@/component/ui';
import { CategorySchema, type Category, type CategoryFormSchema } from '@/model';
import { useMyForm } from '@/lib/hook';
import { categoryService } from '@/service';
import { handleRequest } from '@/lib/func';

interface Props {
    onClose: () => void;
    onSuccess?: (created: Category) => void;
}

export const CategoryForm = ({ onClose, onSuccess }: Props) => {
    const { form, submitHandler } = useMyForm<CategoryFormSchema>({
        schema: CategorySchema,
        submitCallBack: async (data) => {
            await handleRequest({
                data,
                fetch: (d) => categoryService.create(d.name),
                callback: (r) => {
                    onSuccess?.(r);
                    onClose();
                },
            });
        },
    });

    return (
        <FormProvider {...form}>
            <form onSubmit={submitHandler} noValidate className="flex flex-1 flex-col gap-4">
                <TextInput
                    name="name"
                    type="text"
                    noError
                    label="Название категории"
                    placeholder="Например: Персонажи"
                    maxLength={60}
                />
                <SelectAttributePattern />
                <FormActions onCancel={onClose} />
            </form>
        </FormProvider>
    );
};
