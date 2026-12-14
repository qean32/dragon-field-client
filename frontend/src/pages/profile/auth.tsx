import * as React from 'react';
import { AuthForm, RegistrationForm, Background } from '@/component/widget';
import { Title } from '@/component/ui/title';
import { cn } from '@/lib/func';

type Mode = 'login' | 'register';

export const Auth = () => {
    const [mode, setMode] = React.useState<Mode>('login');
    const isLogin = mode === 'login';

    const toRegister = React.useCallback(() => setMode('register'), []);
    const toLogin = React.useCallback(() => setMode('login'), []);

    return (
        <main className="flex min-h-dvh flex-col items-center justify-center px-4 py-2">
            <Background />
            <div className="w-96 max-w-full rounded-2xl bg-darkness p-8 pt-4 shadow-lg">
                <div className="grid">
                    <section
                        aria-hidden={!isLogin}
                        inert={!isLogin ? '' : undefined}
                        className={cn(
                            'col-start-1 row-start-1 flex flex-col gap-4',
                            'transition-[opacity,transform] duration-300 ease-out',
                            isLogin
                                ? 'translate-x-0 opacity-100'
                                : '-translate-x-4 opacity-0 pointer-events-none',
                        )}
                    >
                        <header className="flex flex-col gap-1 text-center">
                            <Title size="md">Вход</Title>
                            <p className="text-sm text-dragon-text-muted">
                                Войдите, чтобы продолжить
                            </p>
                        </header>
                        <AuthForm onSwitch={toRegister} />
                    </section>

                    <section
                        aria-hidden={isLogin}
                        inert={isLogin ? '' : undefined}
                        className={cn(
                            'col-start-1 row-start-1 flex flex-col gap-4',
                            'transition-[opacity,transform] duration-300 ease-out',
                            !isLogin
                                ? 'translate-x-0 opacity-100'
                                : 'translate-x-4 opacity-0 pointer-events-none',
                        )}
                    >
                        <header className="flex flex-col gap-1 text-center">
                            <Title size="md">Регистрация</Title>
                            <p className="text-sm text-dragon-text-muted">
                                Создайте аккаунт, чтобы начать
                            </p>
                        </header>
                        <RegistrationForm onSwitch={toLogin} />
                    </section>
                </div>
            </div>
        </main>
    );
};
