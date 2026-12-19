import { FormProvider } from 'react-hook-form';
import { Button, FormSectionTitle, StatKitSelect, TextInput } from '@/component/ui';
import type { cardFormSchema, Category } from '@/model';
import { categorySchema } from '@/model';
import { useMyForm } from '@/lib/hook';
import { categoryService } from '@/service';
import { handleRequest, toast_ } from '@/lib/func';

interface Props {
    onClose: () => void;
    onSuccess?: (created: Category) => void;
}

export const CategoryForm = ({ onClose, onSuccess }: Props) => {
    const { form, submitHandler } = useMyForm<cardFormSchema>({
        schema: categorySchema,
        submitCallBack: async (data) => {
            await handleRequest({
                data,
                fetch: (d) => categoryService.create(d.name),
                callback: (r) => {
                    toast_('Категория создана');
                    onSuccess?.(r);
                    onClose();
                },
            });
        },
    });

    const { isSubmitting } = form.formState;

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
                    <StatKitSelect name="statKitId" />
                </section>

                <div className="mt-auto flex gap-2 justify-end">
                    <Button variant="ghost" type="button" onClick={onClose} disabled={isSubmitting}>
                        Отмена
                    </Button>
                    <Button type="submit" variant="secondary" size="md" fullWidth loading={isSubmitting}>
                        Создать категорию
                    </Button>
                </div>
            </form>
        </FormProvider>
    );
};
