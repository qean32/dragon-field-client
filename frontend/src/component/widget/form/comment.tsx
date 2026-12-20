import { FormProvider } from 'react-hook-form';
import { AttachmentInput, Button, TextInput } from '@/component/ui';
import { cn, handleRequest, toast_, toUploadInput } from '@/lib/func';
import { useMyForm } from '@/lib/hook';
import { commentSchema } from '@/model';
import { commentService } from '@/service';
import type { Comment, commentFormSchema } from '@/model';

interface Props {
    cardId: number;
    className?: string;
    onCreated?: (comment: Comment) => void;
}

export const CommentForm = ({ cardId, className, onCreated }: Props) => {
    const { form, submitHandler } = useMyForm<commentFormSchema>({
        schema: commentSchema,
        submitCallBack: async (data) => {
            const files = data.files?.length
                ? await Promise.all(data.files.map(toUploadInput))
                : [];

            await handleRequest({
                data: { cardId, message: data.message, files },
                fetch: (d) => commentService.create(d),
                callback: (comment) => {
                    toast_('Комментарий добавлен');
                    form.reset();
                    onCreated?.(comment);
                },
            });
        },
        defaultValues: {
            cardId
        }
    });

    const { isSubmitting } = form.formState;

    return (
        <FormProvider {...form}>
            <form
                onSubmit={submitHandler}
                className={cn('flex w-full items-end gap-3', className)}
                noValidate
            >
                <div className="min-w-0 flex-1">
                    <TextInput
                        name="message"
                        noError
                        label="Комментарий"
                        placeholder="Написать комментарий..."
                        disabled={isSubmitting}
                    />
                </div>

                <AttachmentInput
                    name="files"
                    max={5}
                    accept="*/*"
                    disabled={isSubmitting}
                />

                <Button
                    type="submit"
                    variant="secondary"
                    className="shrink-0"
                    loading={isSubmitting}
                >
                    Отправить
                </Button>
            </form>
        </FormProvider>
    );
};
