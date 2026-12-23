import * as React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogoIcon } from '@/assets/icon';

export const NotFound = () => {
    const navigate = useNavigate();

    const handleBack = (e: React.MouseEvent) => {
        e.preventDefault();
        if (window.history.length > 1) {
            navigate(-1);
        } else {
            navigate('/');
        }
    };

    return (
        <main className="fixed inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center text-center">
                <h1 className="text-5xl uppercase">
                    Страница <span className="text-dragon">404</span>!
                </h1>
                <LogoIcon aria-hidden="true" className="my-2" />
                <p className="mt-3">Как вы сюда попали?</p>
                <Link to="/" onClick={handleBack} className="mt-2 underline">
                    Назад
                </Link>
            </div>
        </main>
    );
};
