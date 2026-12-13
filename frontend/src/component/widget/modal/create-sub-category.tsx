import { Button, TextInput } from "@/component/ui";
import { useMyForm } from "@/lib/hook";
import { categorySchema } from "@/model";
import { FormProvider } from "react-hook-form";
import { categoryService } from "@/service";
import { handleRequest, toast_ } from "@/lib/func";
import type { SubCategory } from "@/model";

interface Props {
    categoryId: number;
    categoryName?: string;
    onClose: () => void;
    onSuccess?: (created: SubCategory) => void;
}

export const CreateSubCategoryModal = ({
    categoryId,
    categoryName,
    onClose,
    onSuccess,
}: Props) => {
    const { form, submitHandler } = useMyForm<{ name: string }>(
        categorySchema.pick({ name: true }),
        async (data: { name: string }) => {
            handleRequest<{ name: string }, SubCategory>({
                callback: (created) => {
                    toast_("Подкатегория создана");
                    onSuccess?.(created);
                    onClose();
                },
                data,
                fetch: (d) => categoryService.createSub(categoryId, d.name),
            });
        },
        (errors) => {
            const first = Object.values(
                errors as Record<string, { message?: string }>
            )[0]?.message;
            toast_(first ?? "Ошибка при создании подкатегории");
        },
        { name: "" }
    );

    return (
        <FormProvider {...form}>
            <form
                onSubmit={submitHandler}
                noValidate
                className="flex flex-col gap-4"
            >
                <div className="flex flex-col gap-1">
                    <h2 className="font-display text-lg sm:text-xl">
                        Новая подкатегория
                    </h2>
                    {categoryName && (
                        <p className="text-sm text-text-secondary">
                            В категории «{categoryName}»
                        </p>
                    )}
                </div>

                <TextInput
                    name="name"
                    type="text"
                    title="Название подкатегории"
                    placeholder="Например: Маги"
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
