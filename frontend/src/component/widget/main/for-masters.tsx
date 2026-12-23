import React from 'react';

const ITEMS = [
    'Интерактивные карты с токенами',
    'Заметки мастера и таймлайн',
    'Генератор случайных событий',
    'Быстрый поиск по каталогу наработок',
] as const;

export const ForMasters: React.FC = () => {
    return (
        <section
            className="flex w-full justify-center py-16"
            aria-labelledby="for-masters-heading"
        >
            <div className="grid w-full max-w-7xl gap-8 px-4 sm:w-10/12 md:grid-cols-2 lg:w-8/12 lg:px-0">
                <ul className="order-2 flex flex-col gap-3 self-center md:order-1">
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
                <div className="order-1 md:order-2 md:text-right">
                    <p className="text-sm font-medium uppercase tracking-wider text-dragon-hover">
                        Гейм-дизайнерам и мастерам
                    </p>
                    <h2
                        id="for-masters-heading"
                        className="mt-2 text-4xl tracking-tight text-platinum sm:text-5xl"
                    >
                        Ведите <span className="font-bold text-dragon">разработку</span>
                    </h2>
                    <p className="mt-3 text-lg text-text-secondary">
                        Всё, чтобы держать темп и не терять детали.
                    </p>
                </div>
            </div>
        </section>
    );
};
