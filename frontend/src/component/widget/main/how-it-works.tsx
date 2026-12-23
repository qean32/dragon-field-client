import React from 'react';
import { useNavigate } from 'react-router-dom';

interface Step {
    n: string;
    title: string;
    text: string;
}

const STEPS: readonly Step[] = [
    {
        n: '01',
        title: 'Заведите раздел',
        text: 'Опишите направление в двух словах — остальное добавите по ходу.',
    },
    {
        n: '02',
        title: 'Наполните каталог',
        text: 'Добавляйте персонажей, существ, карты, механики и предметы из готовых шаблонов.',
    },
    {
        n: '03',
        title: 'Поделитесь с командой',
        text: 'Опубликуйте наработку, пригласите соавторов и обсуждайте прямо на платформе.',
    },
] as const;

export const HowItWorks: React.FC = () => {
    const navigate = useNavigate();

    const handleExamplesClick = React.useCallback(() => {
        navigate('/catalog');
    }, [navigate]);

    return (
        <section
            className="flex w-full justify-center py-20"
            aria-labelledby="how-it-works-heading"
        >
            <div className="w-full max-w-7xl px-4 sm:w-10/12 lg:w-8/12 lg:px-0">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div className="max-w-xl">
                        <p className="text-sm font-medium uppercase tracking-wider text-dragon-hover">
                            Процесс
                        </p>
                        <h2
                            id="how-it-works-heading"
                            className="mt-2 text-4xl tracking-tight text-platinum sm:text-5xl"
                        >
                            Как это <span className="font-bold text-dragon">работает</span>
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={handleExamplesClick}
                        className="text-sm font-medium text-text-secondary transition-colors hover:text-dragon-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dragon focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                        Посмотреть примеры наработок →
                    </button>
                </div>

                <div className="relative mt-12">
                    <div
                        className="absolute left-0 right-0 top-7 hidden h-px bg-linear-to-r from-transparent via-border-hover to-transparent md:block"
                        aria-hidden="true"
                    />

                    <ol className="grid gap-10 md:grid-cols-3 md:gap-6">
                        {STEPS.map((s, i) => (
                            <li key={s.n} className="relative flex flex-col">
                                <div
                                    className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-border bg-dark-primary text-xl font-bold text-dragon"
                                    aria-hidden="true"
                                >
                                    {s.n}
                                </div>

                                <p className="mt-6 text-xl font-semibold text-text-primary">
                                    {s.title}
                                </p>
                                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                                    {s.text}
                                </p>

                                {i < STEPS.length - 1 && (
                                    <span
                                        className="absolute -right-5 top-4 hidden text-border-hover md:block"
                                        aria-hidden="true"
                                    >
                                        →
                                    </span>
                                )}
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
};
