import { Button, TextInput } from "@/component/ui";
import { useMyForm } from "@/lib/hook";
import { categorySchema } from "@/model";
import { FormProvider } from "react-hook-form";
import { categoryService } from "@/service";
import { handleRequest, toast_ } from "@/lib/func";
import { useNavigate } from "react-router-dom";
import type { SubCategory } from "@/model";

interface Props {
    categoryId: number;
    onSuccess?: () => void;
}

export const SubCategoryForm = ({ categoryId, onSuccess }: Props) => {
    const navigate = useNavigate();
    const { form, submitHandler } =
        useMyForm<{ name: string }>(
            categorySchema.pick({ name: true }),
            async (data: { name: string }) => {
                handleRequest<{ name: string }, SubCategory>({
                    callback: (r) => {
                        toast_("Подкатегория создана");
                        onSuccess?.();
                        navigate(`/categories`);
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
                    <Button type="submit" variant="secondary" size="md" fullWidth>
                        Создать подкатегорию
                    </Button>
                </div>
            </form>
        </FormProvider>
    );
};