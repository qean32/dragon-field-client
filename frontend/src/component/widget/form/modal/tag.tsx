import { FormProvider } from 'react-hook-form';
import { FormSectionTitle, TextInput, FormActions } from '@/component/ui';
import { cn, handleRequest, toast_ } from '@/lib/func';
import { useMyForm } from '@/lib/hook';
import { tagService } from '@/service';
import { TagsFormSchema, TagsSchema, type Tag } from '@/model';

interface Props {
    className?: string;
    onClose: () => void;
    onSuccess?: (created: Tag) => void;
}

export const TagForm = ({ className, onClose, onSuccess }: Props) => {
    const { form, submitHandler } = useMyForm<TagsFormSchema>({
        schema: TagsSchema,
        submitCallBack: async (data) => {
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
    });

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

                <FormActions />
            </form>
        </FormProvider>
    );
};
