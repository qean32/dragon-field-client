import React from 'react';
import { useNavigate } from 'react-router-dom';
import { nameProject } from '@/config';
import { Logo } from '@/component/ui';

export const LargeLogo: React.FC = () => {
    const navigate = useNavigate();

    const handleRegisterClick = React.useCallback(() => {
        navigate('/register');
    }, [navigate]);

    return (
        <section
            className="flex w-full flex-col items-center justify-center px-4 py-24 pb-34"
            aria-labelledby="large-logo-heading"
        >
            <Logo size="icon-3xl" />
            <h2
                id="large-logo-heading"
                className="mt-6 text-center text-3xl text-platinum"
            >
                {nameProject}
            </h2>
            <p className="mt-2 max-w-md text-center text-sm text-text-secondary">
                Присоединяйтесь к авторам, которые уже создают свои миры.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                    type="button"
                    onClick={handleRegisterClick}
                    className="rounded-xl bg-dragon px-6 py-3 text-sm font-semibold text-dragon-text-primary transition-colors hover:bg-dragon-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dragon focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                    Создать аккаунт
                </button>
                <a
                    href="#"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-border-hover px-6 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-dragon-magic hover:text-dragon-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dragon focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                    Сообщество
                </a>
            </div>
        </section>
    );
};
