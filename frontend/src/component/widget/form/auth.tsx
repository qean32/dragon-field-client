import * as React from 'react';
import { FormProvider } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Button, GoogleButton, HiddenButton, TextInput } from '@/component/ui';
import { useMyForm } from '@/lib/hook';
import { authSchema } from '@/model';
import { authService, type AuthResult } from '@/service';
import { handleRequest, setToken, toast_ } from '@/lib/func';
import { useUser } from '@/store';

interface Props {
    onSwitch: () => void;
}

export const AuthForm = ({ onSwitch }: Props) => {
    const { setUser } = useUser();
    const navigate = useNavigate();

    const { form, submitHandler } = useMyForm(
        authSchema,
        async (data) => {
            await handleRequest({
                data,
                fetch: authService.auth,
                callback: (r: AuthResult) => {
                    setToken({
                        accessToken: r.accessToken,
                        refreshToken: r.refreshToken,
                    });
                    setUser(r.user);
                    toast_('Добро пожаловать!');
                    navigate('/');
                },
            });
        },
        {
            defaultValues: { email: '', password: '' },
            toastOnError: false,
            onInvalid: (errors) => {
                const first = Object.values(errors)[0]?.message;
                toast_(typeof first === 'string' ? first : 'Ошибка входа');
            },
        },
    );

    const { isSubmitting } = form.formState;

    return (
        <FormProvider {...form}>
            <form onSubmit={submitHandler} noValidate className="flex flex-1 flex-col gap-2">
                <TextInput
                    name="email"
                    type="email"
                    label="Почта"
                    placeholder="you@example.com"
                    autoComplete="email"
                />
                <TextInput
                    name="password"
                    type="password"
                    label="Пароль"
                    autoComplete="current-password"
                />

                <div className="mt-auto flex flex-col gap-2">
                    <Button
                        type="submit"
                        variant="secondary"
                        size="md"
                        fullWidth
                        loading={isSubmitting}
                    >
                        Войти
                    </Button>
                    <GoogleButton />
                    <HiddenButton
                        onClick={onSwitch}
                        className="pt-1"
                        disabled={isSubmitting}
                    >
                        Нет аккаунта? Зарегистрироваться
                    </HiddenButton>
                </div>
            </form>
        </FormProvider>
    );
};
