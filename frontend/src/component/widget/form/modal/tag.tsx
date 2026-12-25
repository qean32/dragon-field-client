import { FormProvider } from 'react-hook-form';
import { TextInput, FormActions } from '@/component/ui';
import { cn, handleRequest, toast_ } from '@/lib/func';
import { useMyForm } from '@/lib/hook';
import { tagService } from '@/service';
import { TagsFormSchema, TagsSchema, type Tag } from '@/model';
import { useTags } from '@/store';

interface Props {
    className?: string;
    onClose: () => void;
    onSuccess?: (created: Tag) => void;
}

export const TagForm = ({ className, onClose, onSuccess }: Props) => {
    const { refetch } = useTags()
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
                    refetch()
                },
            });
        },
    });

    return (
        <FormProvider {...form}>
            <form onSubmit={submitHandler} className={cn('flex flex-col gap-6 flex-1', className)} noValidate>
                <TextInput
                    name="name"
                    type="text"
                    noError
                    label="Название тега"
                    placeholder="Например: Фэнтези"
                    maxLength={60}
                />
                <FormActions onCancel={onClose} />
            </form>
        </FormProvider>
    );
};
