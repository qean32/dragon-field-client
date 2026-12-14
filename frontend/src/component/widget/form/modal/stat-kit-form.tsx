import { FormProvider } from 'react-hook-form';
import { Button, FormSectionTitle, SetStats, TextInput } from '@/component/ui';
import { useMyForm } from '@/lib/hook';
import { statKitSchema, type StatKit } from '@/model';
import { statKitService } from '@/service';
import { handleRequest, toast_, cn } from '@/lib/func';
import { modeEnum } from '@/pages';

interface Props {
    defaultValues?: Partial<ReturnType<typeof statKitSchema.parse>>;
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

    const { form, submitHandler } = useMyForm(
        statKitSchema,
        async (data) => {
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
        {
            defaultValues,
            toastOnError: false,
            onInvalid: (errors) => {
                const first = Object.values(errors)[0]?.message;
                toast_(typeof first === 'string' ? first : 'Проверьте поля формы');
            },
        },
    );

    const { isSubmitting } = form.formState;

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

                <div className="flex flex-wrap justify-end gap-2">
                    {onClose && (
                        <Button
                            variant="ghost"
                            type="button"
                            onClick={onClose}
                            disabled={isSubmitting}
                        >
                            Отмена
                        </Button>
                    )}
                    <Button type="submit" variant="secondary" loading={isSubmitting}>
                        {isUpdate ? 'Обновить набор' : 'Создать набор'}
                    </Button>
                </div>
            </form>
        </FormProvider>
    );
};
