import { Button, TextInput } from "@/component/ui";
import { useMyForm } from "@/lib/hook";
import { tagsFormSchema, tagsSchema } from "@/model";
import { FormProvider } from "react-hook-form";
import { tagService } from "@/service";
import { handleRequest, toast_ } from "@/lib/func";
import type { Tag } from "@/model";

interface Props {
    onClose: () => void;
    onSuccess?: (created: Tag) => void;
}

export const CreateTagModal = ({ onClose, onSuccess }: Props) => {
    const { form, submitHandler } = useMyForm<tagsFormSchema>(
        tagsSchema,
        async (data: tagsFormSchema) => {
            handleRequest<tagsFormSchema, Tag>({
                data,
                callback: (created) => {
                    toast_("Тэг создан");
                    onSuccess?.(created);
                    onClose();
                },
                fetch: (d) => tagService.create(d.name),
            });
        },
        (errors) => {
            const first = Object.values(
                errors as Record<string, { message?: string }>
            )[0]?.message;
            toast_(first ?? "Ошибка при создании тэга");
        }
    );

    return (
        <FormProvider {...form}>
            <form
                onSubmit={submitHandler}
                noValidate
                className="flex flex-col gap-4"
            >
                <h2 className="font-display text-lg sm:text-xl">Новый тэг</h2>

                <TextInput
                    name="name"
                    title="Название тэга"
                    placeholder="Например: огонь"
                    maxLength={60}
                />

                <div className="flex flex-wrap justify-end gap-2">
                    <Button variant="ghost" type="button" onClick={onClose}>
                        Отмена
                    </Button>
                    <Button type="submit" variant="secondary">
                        Создать
                    </Button>
                </div>
            </form>
        </FormProvider>
    );
};
