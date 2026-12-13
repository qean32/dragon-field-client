import { Button, TextInput } from "@/component/ui";
import { useMyForm } from "@/lib/hook";
import { categorySchema } from "@/model";
import { FormProvider } from "react-hook-form";
import { categoryService } from "@/service";
import { handleRequest, toast_ } from "@/lib/func";
import type { SubCategory } from "@/model";

interface Props {
    categoryId: number;
    onClose: () => void;
    onSuccess?: (created: SubCategory) => void;
}

export const SubCategoryForm = ({ categoryId, onClose, onSuccess }: Props) => {
    const { form, submitHandler } =
        useMyForm<{ name: string }>(
            categorySchema.pick({ name: true }),
            async (data: { name: string }) => {
                handleRequest<{ name: string }, SubCategory>({
                    callback: (created) => {
                        toast_("Подкатегория создана");
                        onSuccess?.(created);
                    },
                    data,
                    fetch: (d) => categoryService.createSub(categoryId, d.name),
                });
            },
            (errors) => {
                const first = Object.values(errors as Record<string, { message?: string }>)[0]?.message;
                toast_(first ?? "Ошибка при создании подкатегории");
            },
            { name: "" }
        );

    return (
        <FormProvider {...form}>
            <form onSubmit={submitHandler} noValidate className="flex flex-1 flex-col gap-2">
                <TextInput
                    name="name"
                    type="text"
                    title="Название подкатегории"
                    placeholder="Например: Маги"
                    maxLength={60}
                />

                <div className="mt-auto flex flex-col gap-2">
                    <Button variant="ghost" type="button" onClick={onClose}>
                        Отмена
                    </Button>
                    <Button type="submit" variant="secondary" size="md" fullWidth>
                        Создать подкатегорию
                    </Button>
                </div>
            </form>
        </FormProvider>
    );
};