import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/func';

interface Props {
    className?: string;
}

export const NeedAuth = ({ className }: Props) => {
    const location = useLocation();

    return (
        <main
            className={cn(
                'fixed inset-0 flex flex-col items-center justify-center gap-8 bg-darkness px-6 text-center',
                className,
            )}
        >
            <div className="flex flex-col items-center gap-4">
                <h1 className="text-5xl font-bold uppercase tracking-tight sm:text-7xl">
                    Необходима{' '}
                    <span className="text-dragon">авторизация</span>!
                </h1>

                <p className="max-w-md text-sm text-text-secondary">
                    Чтобы продолжить, войдите в аккаунт или зарегистрируйтесь.
                </p>

                <div className="flex flex-col items-center gap-2 sm:flex-row">
                    <Link
                        to="/auth"
                        state={{ from: location }}
                        className="text-sm text-magic-light underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-platinum"
                    >
                        Авторизоваться
                    </Link>
                    <Link
                        to="/"
                        className="text-sm text-text-secondary underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-platinum"
                    >
                        На главную
                    </Link>
                </div>
            </div>

            <img
                src="/icon/no-find-data-1.svg"
                alt=""
                className="h-32 w-auto opacity-80 sm:h-40"
            />
        </main>
    );
};
