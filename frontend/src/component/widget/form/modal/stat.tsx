import { FormProvider } from 'react-hook-form';
import { Button, FormSectionTitle, TextInput, TextArea } from '@/component/ui';
import { useMyForm } from '@/lib/hook';
import { statFormSchema, statSchema, type Stat } from '@/model';
import { statService } from '@/service';
import { handleRequest, toast_, cn } from '@/lib/func';
import { modeEnum } from '@/config';

interface Props {
    defaultValues?: statFormSchema;
    className?: string;
    mode?: modeEnum;
    statId?: number;
    onSuccess?: (stat: Stat) => void;
    onClose?: () => void;
}

export const StatForm = ({
    className,
    defaultValues,
    statId,
    mode = modeEnum.create,
    onSuccess,
    onClose,
}: Props) => {
    const isUpdate = mode === modeEnum.update;

    const { form, submitHandler } = useMyForm<statFormSchema>({
        schema: statSchema,
        submitCallBack: async (data) => {
            if (isUpdate && statId == null) {
                toast_('Не указан id стата');
                return;
            }

            const payload = {
                name: data.name,
                description: data.description ?? '',
                formula: data.formula ?? '',
            };

            const fetchFn = isUpdate
                ? () => statService.update({ id: statId!, ...payload })
                : () => statService.create(payload);

            await handleRequest({
                data,
                fetch: fetchFn,
                callback: (stat) => {
                    toast_(isUpdate ? 'Стат обновлён' : 'Стат создан');
                    onSuccess?.(stat);
                    onClose?.();
                },
            });
        },
        defaultValues,
    });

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
                        label="Название стата"
                        placeholder="Например, Сила"
                    />
                    <TextArea
                        name="description"
                        label="Описание"
                        placeholder="Что делает этот стат"
                        rows={3}
                    />
                </section>

                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Формула</FormSectionTitle>
                    <TextInput
                        name="formula"
                        label="Формула (необязательно)"
                        placeholder="Например: Сила * 2 + Ловкость"
                    />
                    <p className="text-sm text-smoke-muted">
                        Если формула не задана — стат заполняется вручную при
                        создании карточки. Если задана — значение вычисляется
                        автоматически из других статов набора.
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
                        {isUpdate ? 'Обновить стат' : 'Создать стат'}
                    </Button>
                </div>
            </form>
        </FormProvider>
    );
};
