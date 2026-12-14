import { Background, ResetPasswordForm } from '@/component/widget';

export const ResetPassword = () => (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-dark px-4 py-8 sm:py-12">
        <Background />

        <div className="relative z-10 w-full max-w-md">
            <header className="mb-6 flex flex-col items-center text-center">
                <h1 className="text-3xl font-extrabold tracking-tight text-platinum sm:text-4xl">
                    Сброс пароля
                </h1>
                <div className="mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-dragon-magic to-transparent" />
                <p className="mt-4 text-sm text-text-secondary">
                    Укажите email, на который зарегистрирован аккаунт — мы пришлём ссылку для смены пароля.
                </p>
            </header>

            <div className="rounded-2xl border border-border bg-dark-primary/60 p-6 shadow-2xl backdrop-blur-sm sm:p-8 2xl:p-10">
                <ResetPasswordForm />
            </div>
        </div>
    </main>
);
