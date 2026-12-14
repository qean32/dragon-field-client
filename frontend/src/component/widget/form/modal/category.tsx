import { FormProvider } from 'react-hook-form';
import { Button, FormSectionTitle, TextInput } from '@/component/ui';
import { StatKitSelect } from '@/component/ui/form/select/set-stat-kit';
import type { Category } from '@/model';
import { categorySchema } from '@/model';
import { useMyForm } from '@/lib/hook';
import { categoryService } from '@/service';
import { handleRequest, toast_ } from '@/lib/func';

interface Props {
    onClose: () => void;
    onSuccess?: (created: Category) => void;
}

export const CategoryForm = ({ onClose, onSuccess }: Props) => {
    const { form, submitHandler } = useMyForm(
        categorySchema,
        async (data) => {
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
        {
            defaultValues: { name: '' },
            toastOnError: false,
            onInvalid: (errors) => {
                const first = Object.values(errors)[0]?.message;
                toast_(typeof first === 'string' ? first : 'Ошибка при создании категории');
            },
        },
    );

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

                <div className="mt-auto flex flex-col gap-2">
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
