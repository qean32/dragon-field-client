import { Button, GoogleButton, HiddenButton, TextInput } from "@/component/ui";
import { useMyForm } from "@/lib/hook";
import { authFormSchema, authSchema } from "@/model";
import { FormProvider } from "react-hook-form";
import { AuthResult, authService } from "@/service";
import { handleRequest, setToken, toast_ } from "@/lib/func";
import { useNavigate } from "react-router-dom";
import { useUser } from "@/store";

interface Props {
    onSwitch: () => void;
}

export const AuthForm = ({ onSwitch }: Props) => {
    const { setUser } = useUser();
    const navigate = useNavigate();
    const { form, submitHandler } =
        useMyForm<authFormSchema>(
            authSchema,
            async (data: authFormSchema) => {
                handleRequest<authFormSchema, AuthResult>({
                    callback: (r) => {
                        setToken({
                            accessToken: r.accessToken,
                            refreshToken: r.refreshToken,
                        });
                        setUser(r.user);
                        toast_("Добро пожаловать!");
                        navigate("/");
                    },
                    data,
                    fetch: authService.auth,
                });
            },
            (errors) => {
                const first = Object.values(errors as Record<string, { message?: string }>)[0]?.message;
                toast_(first ?? "Ошибка входа");
            }
        );

    return (
        <FormProvider {...form}>
            <form onSubmit={submitHandler} noValidate className="flex flex-1 flex-col gap-2">
                <TextInput name="email" type="email" title="Почта" autoComplete="email" />
                <TextInput name="password" type="password" title="Пароль" autoComplete="current-password" />

                <div className="mt-auto flex flex-col gap-2">
                    <Button type="submit" variant="secondary" size="md" fullWidth>Войти</Button>
                    <GoogleButton />
                    <HiddenButton onClick={onSwitch} className='pt-1' >Нет аккаунта? Зарегистрироваться</HiddenButton>
                </div>
            </form>
        </FormProvider>
    );
};

