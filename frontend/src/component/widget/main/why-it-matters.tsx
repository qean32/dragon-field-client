import React from 'react';

const REASONS = [
    {
        title: 'Единый источник правды',
        text: 'Наработки не теряются в чатах и личных папках — у команды всегда актуальная версия.',
    },
    {
        title: 'Прозрачность прогресса',
        text: 'Видно, что уже сделано, что в работе и где нужна помощь. Легче планировать спринты.',
    },
    {
        title: 'Быстрый онбординг',
        text: 'Новый участник за пару часов понимает, как устроена игра и чем он может помочь.',
    },
    {
        title: 'Переиспользование',
        text: 'Персонажи, механики и карты переиспользуются между сценами и режимами, а не пишутся заново.',
    },
] as const;

export const WhyItMatters: React.FC = () => {
    return (
        <section
            className="flex w-full justify-center bg-darkness py-20"
            aria-labelledby="why-it-matters-heading"
        >
            <div className="w-full max-w-7xl px-4 sm:w-10/12 lg:w-8/12 lg:px-0">
                <div className="max-w-2xl">
                    <p className="text-sm font-medium uppercase tracking-wider text-dragon-hover">
                        Зачем это нужно
                    </p>
                    <h2
                        id="why-it-matters-heading"
                        className="mt-2 text-4xl tracking-tight text-platinum sm:text-5xl"
                    >
                        Почему платформа{' '}
                        <span className="font-bold text-dragon">важна</span> для команды
                    </h2>
                    <p className="mt-3 text-lg text-text-secondary">
                        Мы делаем одну игру вместе, и без общего пространства
                        наработки расползаются по десяткам каналов. Платформа
                        превращает разрозненные идеи в управляемый актив команды.
                    </p>
                </div>

                <ol className="mt-12 grid gap-6 md:grid-cols-2">
                    {REASONS.map((r, i) => (
                        <li
                            key={r.title}
                            className="group relative flex gap-5 rounded-2xl border border-border bg-dark-primary p-6 transition-colors hover:border-dragon-magic"
                        >
                            <span
                                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-darkness text-lg font-bold text-dragon transition-colors group-hover:border-dragon-magic group-hover:text-dragon-hover"
                                aria-hidden="true"
                            >
                                {String(i + 1).padStart(2, '0')}
                            </span>

                            <div className="min-w-0">
                                <h3 className="text-lg font-semibold text-text-primary transition-colors group-hover:text-dragon-hover">
                                    {r.title}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                                    {r.text}
                                </p>
                            </div>

                            <span
                                className="pointer-events-none absolute inset-x-6 bottom-0 h-px bg-linear-to-r from-transparent via-dragon-magic/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
                                aria-hidden="true"
                            />
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
};
