import { Button, TextArea, TextInput } from "@/component/ui";
import { useMyForm } from "@/lib/hook";
import { statSchema, type statFormSchema, type Stat } from "@/model";
import { FormProvider } from "react-hook-form";
import { statService } from "@/service";
import { handleRequest, toast_ } from "@/lib/func";

interface Props {
    onClose: () => void;
    onSuccess?: (created: Stat) => void;
}

export const CreateStatModal = ({ onClose, onSuccess }: Props) => {
    const { form, submitHandler } = useMyForm<statFormSchema>(
        statSchema,
        async (data: statFormSchema) => {
            handleRequest<statFormSchema, Stat>({
                data,
                callback: (created) => {
                    toast_("Стат создан");
                    onSuccess?.(created);
                    onClose();
                },
                fetch: (d) =>
                    statService.create({
                        name: d.name,
                        description: d.description ?? "",
                        formula: d.formula,
                    }),
            });
        },
        (errors) => {
            const first = Object.values(
                errors as Record<string, { message?: string }>
            )[0]?.message;
            toast_(first ?? "Ошибка при создании стата");
        }
    );

    return (
        <FormProvider {...form}>
            <form
                onSubmit={submitHandler}
                noValidate
                className="flex flex-col gap-4"
            >
                <h2 className="font-display text-lg sm:text-xl">Новый стат</h2>

                <TextInput
                    name="name"
                    title="Название стата"
                    placeholder="Например, Сила"
                />

                <TextArea
                    name="description"
                    title="Что делает стат (необязательно)"
                />

                <TextArea
                    name="formula"
                    title="Например: base + level * 2"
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
