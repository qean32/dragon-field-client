import * as React from 'react';
import { FormProvider } from 'react-hook-form';
import { Button, FormSectionTitle, TextInput } from '@/component/ui';
import { cn, handleRequest, toast_ } from '@/lib/func';
import { useMyForm } from '@/lib/hook';
import { resetPasswordSchema } from '@/model';
import { authService } from '@/service';

interface Props {
    className?: string;
}

export const ResetPasswordForm = ({ className }: Props) => {
    const [sent, setSent] = React.useState(false);

    const { form, submitHandler } = useMyForm(
        resetPasswordSchema,
        async (data) => {
            await handleRequest({
                data,
                fetch: (d) => authService.resetPassword(d),
                callback: () => {
                    toast_('Ссылка отправлена');
                    setSent(true);
                },
            });
        },
        {
            defaultValues: { email: '' },
            toastOnError: false,
            onInvalid: (errors: any) => {
                const first = (Object.values(errors as any)[0] as any)?.message;
                toast_(typeof first === 'string' ? first : 'Ошибка при отправке ссылки');
            },
        },
    );

    const { isSubmitting } = form.formState;

    if (sent) {
        return (
            <div className={cn('flex flex-col gap-6', className)}>
                <div
                    role="status"
                    className="rounded-xl border border-dragon-magic/40 bg-dragon-magic/10 p-5"
                >
                    <p className="text-sm font-semibold text-text-primary">
                        Письмо отправлено
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                        Если такой email зарегистрирован, на него придёт ссылка
                        для сброса пароля. Проверьте папку «Спам», если письма
                        нет в течение пары минут.
                    </p>
                </div>
                <Button
                    type="button"
                    variant="secondary"
                    onClick={() => {
                        form.reset();
                        setSent(false);
                    }}
                >
                    Отправить ещё раз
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
                    <FormSectionTitle>Email</FormSectionTitle>
                    <TextInput
                        name="email"
                        type="email"
                        label="Email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        disabled={isSubmitting}
                    />
                </section>

                <Button type="submit" variant="secondary" loading={isSubmitting}>
                    Отправить ссылку
                </Button>
            </form>
        </FormProvider>
    );
};
