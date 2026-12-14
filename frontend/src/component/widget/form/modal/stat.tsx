import * as React from 'react';
import { FormProvider } from 'react-hook-form';
import { Button, FormSectionTitle, TextArea, TextInput } from '@/component/ui';
import { useMyForm } from '@/lib/hook';
import { statSchema, type Stat } from '@/model';
import { statService } from '@/service';
import { handleRequest, toast_, cn } from '@/lib/func';

interface Props {
    className?: string;
    onClose?: () => void;
    onSuccess?: (created: Stat) => void;
}

export const StatForm = ({ className, onClose, onSuccess }: Props) => {
    const { form, submitHandler } = useMyForm(
        statSchema,
        async (data) => {
            await handleRequest({
                data,
                fetch: (d) =>
                    statService.create({
                        name: d.name,
                        description: d.description ?? '',
                        formula: d.formula ?? '',
                    }),
                callback: (created) => {
                    toast_('Стат создан');
                    onSuccess?.(created);
                    onClose?.();
                },
            });
        },
        {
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
                        label="Название стата"
                        placeholder="Например, Сила"
                    />
                </section>

                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Описание</FormSectionTitle>
                    <TextArea
                        name="description"
                        label="Что делает стат (необязательно)"
                    />
                </section>

                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Формула</FormSectionTitle>
                    <TextArea
                        name="formula"
                        label="Формула расчёта"
                        placeholder="Например: base + level * 2"
                        maxLength={2000}
                    />
                    <p className="text-sm text-smoke-muted">
                        Максимум — 2000 символов.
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
                        Создать стат
                    </Button>
                </div>
            </form>
        </FormProvider>
    );
};
