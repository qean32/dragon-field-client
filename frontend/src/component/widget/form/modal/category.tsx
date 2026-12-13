import { Button, FormSectionTitle, TextInput } from "@/component/ui";
import type { Category } from "@/model";
import { categoryFormSchema, categorySchema } from "@/model";
import { useMyForm } from "@/lib/hook";
import { FormProvider } from "react-hook-form";
import { categoryService } from "@/service";
import { handleRequest, toast_ } from "@/lib/func";
import { StatKitSelect } from "@/component/ui/form/select/set-stat-kit";

interface Props {
    onClose: () => void;
    onSuccess?: (created: Category) => void;
}

export const CategoryForm = ({ onClose, onSuccess }: Props) => {
    const { form, submitHandler } =
        useMyForm<categoryFormSchema>(
            categorySchema,
            async (data: categoryFormSchema) => {
                handleRequest<categoryFormSchema, Category>({
                    callback: (r) => {
                        toast_("Категория создана");
                        onSuccess?.(r);
                    },
                    data,
                    fetch: (d) => categoryService.create(d.name),
                });
            },
            (errors) => {
                const first = Object.values(errors as Record<string, { message?: string }>)[0]?.message;
                toast_(first ?? "Ошибка при создании категории");
            },
            { name: "" }
        );

    return (
        <FormProvider {...form}>
            <form onSubmit={submitHandler} noValidate className="flex flex-1 flex-col gap-2">
                <TextInput
                    name="name"
                    type="text"
                    title="Название категории"
                    placeholder="Например: Персонажи"
                    maxLength={60}
                />
                <div className="flex flex-col gap-6 lg:col-span-4">
                    <section className="flex flex-col gap-4">
                        <FormSectionTitle>Набор статов</FormSectionTitle>
                        <StatKitSelect name="statKitId" />
                    </section>
                </div>

                <div className="mt-auto flex flex-col gap-2">
                    <Button variant="ghost" type="button" onClick={onClose}>
                        Отмена
                    </Button>
                    <Button type="submit" variant="secondary" size="md" fullWidth>
                        Создать категорию
                    </Button>
                </div>
            </form>
        </FormProvider>
    );
};
