import { Button, FormSectionTitle, SetStats, TextInput } from "@/component/ui";
import { useMyForm } from "@/lib/hook";
import { statKitSchema, type statKitFormSchema, type StatKit } from "@/model";
import { FormProvider } from "react-hook-form";
import { statKitService } from "@/service";
import { handleRequest, toast_, cn } from "@/lib/func";
import { modeEnum } from "@/pages";

interface Props {
    defaultValues?: Partial<statKitFormSchema>;
    className?: string;
    mode?: modeEnum;
    statKitId: number;
    /** Если передан — используется в модалке вместо navigate */
    onSuccess?: (kit: StatKit) => void;
    onClose?: () => void;
}

export const StatKitForm = ({
    className,
    defaultValues,
    statKitId,
    mode,
    onSuccess,
    onClose,
}: Props) => {
    const { form, submitHandler } = useMyForm<statKitFormSchema>(
        statKitSchema,
        async (data: statKitFormSchema) => {
            if (mode === modeEnum.update) {
                handleRequest<statKitFormSchema, StatKit>({
                    data,
                    callback: (kit) => {
                        toast_("Набор статов обновлён");
                        onSuccess?.(kit);
                        if (onClose) onClose();
                    },
                    fetch: (d) =>
                        statKitService.update({
                            id: statKitId,
                            name: d.name,
                            statIds: d.statIds ?? [],
                        }),
                });
            } else {
                handleRequest<statKitFormSchema, StatKit>({
                    data,
                    callback: (kit) => {
                        toast_("Набор статов создан");
                        onSuccess?.(kit);
                        if (onClose) onClose();
                    },
                    fetch: (d) =>
                        statKitService.create({
                            name: d.name,
                            statIds: d.statIds ?? [],
                        }),
                });
            }
        },
        (data) => console.log(data),
        defaultValues
    );

    return (
        <FormProvider {...form}>
            <form
                onSubmit={submitHandler}
                className={cn("flex flex-col gap-8", className)}
                noValidate
            >
                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Основное</FormSectionTitle>
                    <TextInput
                        name="name"
                        title="Название набора"
                        placeholder="Например, Базовые статы"
                    />
                </section>

                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Статы</FormSectionTitle>
                    <SetStats name="statIds" title="Статы" />
                    <p className="text-sm text-white/50">
                        Статы добавляются как теги. Порядок выбора сохраняется.
                    </p>
                </section>

                <div className="flex flex-wrap justify-end gap-2">
                    {onClose && (
                        <Button variant="ghost" type="button" onClick={onClose}>
                            Отмена
                        </Button>
                    )}
                    <Button type="submit" variant="secondary">
                        {mode === modeEnum.update
                            ? "Обновить набор"
                            : "Создать набор"}
                    </Button>
                </div>
            </form>
        </FormProvider>
    );
};
