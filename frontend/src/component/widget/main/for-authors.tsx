import React from 'react';

const ITEMS = [
    'Конструктор персонажей и существ',
    'Бестиарий с характеристиками',
    'Экспорт в популярные системы',
    'Совместная работа над наработками',
] as const;

export const ForAuthors: React.FC = () => {
    return (
        <section
            className="flex w-full justify-center py-16"
            aria-labelledby="for-authors-heading"
        >
            <div className="grid w-full max-w-7xl gap-8 px-4 sm:w-10/12 md:grid-cols-2 lg:w-8/12 lg:px-0">
                <div>
                    <p className="text-sm font-medium uppercase tracking-wider text-dragon-hover">
                        Дизайнерам и авторам
                    </p>
                    <h2
                        id="for-authors-heading"
                        className="mt-2 text-4xl tracking-tight text-platinum sm:text-5xl"
                    >
                        Всё для <span className="font-bold text-dragon">создателей</span>
                    </h2>
                    <p className="mt-3 text-lg text-text-secondary">
                        Инструменты, которые растут вместе с нашей игрой.
                    </p>
                </div>
                <ul className="flex flex-col gap-3 self-center">
                    {ITEMS.map((t) => (
                        <li key={t} className="flex items-start gap-3 text-text-secondary">
                            <span
                                className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-dragon"
                                aria-hidden="true"
                            />
                            {t}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};
