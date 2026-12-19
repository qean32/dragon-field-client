import { FormProvider } from 'react-hook-form';
import { FormActions, FormSectionTitle, SetStats, TextInput } from '@/component/ui';
import { useMyForm } from '@/lib/hook';
import { statKitFormSchema, statKitSchema, type StatKit } from '@/model';
import { statKitService } from '@/service';
import { handleRequest, toast_, cn } from '@/lib/func';
import { modeEnum } from '@/config';

interface Props {
    defaultValues?: statKitFormSchema;
    className?: string;
    mode?: modeEnum;
    statKitId?: number;
    onSuccess?: (kit: StatKit) => void;
    onClose?: () => void;
}

export const StatKitForm = ({
    className,
    defaultValues,
    statKitId,
    mode = modeEnum.create,
    onSuccess,
    onClose,
}: Props) => {
    const isUpdate = mode === modeEnum.update;

    const { form, submitHandler } = useMyForm<statKitFormSchema>({
        schema: statKitSchema,
        submitCallBack: async (data) => {
            if (isUpdate && statKitId == null) {
                toast_('Не указан id набора');
                return;
            }

            const fetchFn = isUpdate
                ? (d: typeof data) =>
                    statKitService.update({
                        id: statKitId!,
                        name: d.name,
                        statIds: d.statIds ?? [],
                    })
                : (d: typeof data) =>
                    statKitService.create({
                        name: d.name,
                        statIds: d.statIds ?? [],
                    });

            await handleRequest({
                data,
                fetch: fetchFn,
                callback: (kit) => {
                    toast_(isUpdate ? 'Набор статов обновлён' : 'Набор статов создан');
                    onSuccess?.(kit);
                    onClose?.();
                },
            });
        },
        defaultValues,
    });

    return (
        <FormProvider {...form}>
            <form
                onSubmit={submitHandler}
                className={cn('flex flex-col gap-8', className)}
                noValidate
            >
                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Основное</FormSectionTitle>
                    <TextInput
                        name="name"
                        label="Название набора"
                        placeholder="Например, Базовые статы"
                    />
                </section>

                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Статы</FormSectionTitle>
                    <SetStats name="statIds" title="Статы" />
                    <p className="text-sm text-smoke-muted">
                        Статы добавляются как теги. Порядок выбора сохраняется.
                    </p>
                </section>

                <FormActions submitLabel={isUpdate ? 'Обновить набор' : 'Создать набор'} />
            </form>
        </FormProvider>
    );
};
