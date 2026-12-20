import { FormProvider } from 'react-hook-form';
import { FormActions, FormSectionTitle, SelectAttributePattern, TextInput } from '@/component/ui';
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
            <form onSubmit={submitHandler} noValidate className="flex flex-1 flex-col gap-2">
                <TextInput
                    name="name"
                    type="text"
                    label="Название категории"
                    placeholder="Например: Персонажи"
                    maxLength={60}
                />

                <section aria-label="Набор статов" className="flex flex-col gap-4">
                    <FormSectionTitle>Набор статов</FormSectionTitle>
                    <SelectAttributePattern name="AttributePatternId" />
                </section>

                <FormActions />
            </form>
        </FormProvider>
    );
};
