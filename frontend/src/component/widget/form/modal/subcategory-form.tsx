import { FormProvider } from 'react-hook-form';
import { Button, TextInput } from '@/component/ui';
import { useMyForm } from '@/lib/hook';
import { categorySchema } from '@/model';
import { categoryService } from '@/service';
import { handleRequest, toast_, cn } from '@/lib/func';
import type { SubCategory } from '@/model';

const subCategorySchema = categorySchema.pick({ name: true });

interface Props {
    categoryId: number;
    onClose: () => void;
    onSuccess?: (created: SubCategory) => void;
    className?: string;
}

export const SubCategoryForm = ({ categoryId, onClose, onSuccess, className }: Props) => {
    const { form, submitHandler } = useMyForm(
        subCategorySchema,
        async (data) => {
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
        {
            defaultValues: { name: '' },
            toastOnError: false,
            onInvalid: (errors) => {
                const first = Object.values(errors)[0]?.message;
                toast_(typeof first === 'string' ? first : 'Ошибка при создании подкатегории');
            },
        },
    );

    const { isSubmitting } = form.formState;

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

                <div className="mt-auto flex flex-col gap-2">
                    <Button
                        variant="ghost"
                        type="button"
                        onClick={onClose}
                        disabled={isSubmitting}
                    >
                        Отмена
                    </Button>
                    <Button
                        type="submit"
                        variant="secondary"
                        size="md"
                        fullWidth
                        loading={isSubmitting}
                    >
                        Создать подкатегорию
                    </Button>
                </div>
            </form>
        </FormProvider>
    );
};
