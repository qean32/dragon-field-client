import { AttachmentInput, Button, TextInput } from "@/component/ui";
import { cn, toUploadInput } from "@/lib/func";
import { useMyForm } from "@/lib/hook";
import { commentFormSchema, commentSchema } from "@/model";
import { FormProvider } from "react-hook-form";
import { commentService } from "@/service";
import { handleRequest, toast_ } from "@/lib/func";
import type { Comment } from "@/model";

interface Props {
    cardId: number;
    className?: string;
    onCreated?: (comment: Comment) => void;
}

export const CommentForm = ({
    cardId,
    className,
    onCreated,
}: Props) => {
    const { form, submitHandler } = useMyForm<commentFormSchema>(
        commentSchema,
        async (data: commentFormSchema) => {
            const files = data.files
                ? await Promise.all(data.files.map(toUploadInput))
                : null;

            handleRequest<commentFormSchema, Comment>({
                callback: (comment) => {
                    toast_("Комментарий добавлен");
                    form.reset();
                    onCreated?.(comment);
                },
                data: { cardId, message: data.message, files },
                fetch: (d) => commentService.create(d),
            });
        },
        (errors) => { console.log(errors) },
        { cardId, message: "", files: [] },
    );

    return (
        <FormProvider {...form}>
            <form
                onSubmit={submitHandler}
                className={cn("flex w-full items-end gap-3", className)}
                noValidate
            >
                <div className="min-w-0 flex-1">
                    <TextInput name="message" />
                </div>

                <AttachmentInput name="files" max={5} accept="*/*" />

                <Button type="submit" variant="secondary" className="shrink-0">
                    Отправить комментарий
                </Button>
            </form>
        </FormProvider>
    );
};
