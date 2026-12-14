import * as React from 'react';
import { FormProvider } from 'react-hook-form';
import { Button, FormSectionTitle, TextInput } from '@/component/ui';
import { cn, handleRequest, toast_ } from '@/lib/func';
import { useMyForm } from '@/lib/hook';
import { changePasswordSchema } from '@/model';
import { authService } from '@/service';

interface Props {
    className?: string;
}

export const ChangePasswordForm = ({ className }: Props) => {
    const [saved, setSaved] = React.useState(false);

    const { form, submitHandler } = useMyForm(
        changePasswordSchema,
        async (data) => {
            await handleRequest({
                data,
                fetch: (d) => authService.changePassword(d),
                callback: () => {
                    toast_('Пароль обновлён');
                    setSaved(true);
                },
            });
        },
        {
            defaultValues: { password: '', confirmPassword: '' },
            toastOnError: false,
            onInvalid: (errors) => {
                const first = Object.values(errors)[0]?.message;
                toast_(typeof first === 'string' ? first : 'Ошибка смены пароля');
            },
        },
    );

    const { isSubmitting } = form.formState;

    if (saved) {
        return (
            <div className={cn('flex flex-col gap-6', className)}>
                <div
                    role="status"
                    className="rounded-xl border border-dragon-magic/40 bg-dragon-magic/10 p-5"
                >
                    <p className="text-sm font-semibold text-text-primary">Пароль обновлён</p>
                    <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                        Используйте новый пароль при следующем входе.
                    </p>
                </div>
                <Button
                    type="button"
                    variant="secondary"
                    onClick={() => {
                        form.reset();
                        setSaved(false);
                    }}
                >
                    Сменить ещё раз
                </Button>
            </div>
        );
    }

    return (
        <FormProvider {...form}>
            <form
                onSubmit={submitHandler}
                className={cn('flex flex-col gap-2', className)}
                noValidate
            >
                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Новый пароль</FormSectionTitle>
                    <TextInput
                        name="password"
                        type="password"
                        label="Новый пароль"
                        placeholder="Минимум 8 символов"
                        autoComplete="new-password"
                    />
                </section>

                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Повторите пароль</FormSectionTitle>
                    <TextInput
                        name="confirmPassword"
                        type="password"
                        label="Повторите пароль"
                        placeholder="Повторите ввод"
                        autoComplete="new-password"
                    />
                </section>

                <Button type="submit" variant="secondary" loading={isSubmitting}>
                    Сохранить пароль
                </Button>
            </form>
        </FormProvider>
    );
};
