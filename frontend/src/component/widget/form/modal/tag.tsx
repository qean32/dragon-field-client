import { FormProvider } from 'react-hook-form';
import { FormSectionTitle, Button, TextInput } from '@/component/ui';
import { cn, handleRequest, toast_ } from '@/lib/func';
import { useMyForm } from '@/lib/hook';
import { tagsSchema } from '@/model';
import { tagService } from '@/service';
import type { Tag } from '@/model';

interface Props {
    className?: string;
    onClose: () => void;
    onSuccess?: (created: Tag) => void;
}

export const TagForm = ({ className, onClose, onSuccess }: Props) => {
    const { form, submitHandler } = useMyForm(
        tagsSchema,
        async (data) => {
            await handleRequest({
                data,
                fetch: (d) => tagService.create(d.name),
                callback: (created) => {
                    toast_('Тег создан');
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
                toast_(typeof first === 'string' ? first : 'Ошибка при создании тега');
            },
        },
    );

    const { isSubmitting } = form.formState;

    return (
        <FormProvider {...form}>
            <form onSubmit={submitHandler} className={cn('flex flex-col gap-8', className)} noValidate>
                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Основное</FormSectionTitle>
                    <TextInput
                        name="name"
                        type="text"
                        label="Название тега"
                        placeholder="Например: Фэнтези"
                        maxLength={60}
                    />
                </section>

                <div className="flex flex-wrap justify-end gap-2">
                    <Button
                        variant="ghost"
                        type="button"
                        onClick={onClose}
                        disabled={isSubmitting}
                    >
                        Отмена
                    </Button>
                    <Button type="submit" variant="secondary" loading={isSubmitting}>
                        Создать тег
                    </Button>
                </div>
            </form>
        </FormProvider>
    );
};
