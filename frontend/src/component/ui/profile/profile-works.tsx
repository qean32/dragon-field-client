import * as React from 'react';
import { Card } from '@/component/ui';
import { FilterCatalog } from '@/component/widget';
import { cn } from '@/lib/func';
import type { Card as CardModel } from '@/model';
import { NoFoundNotification } from '@/component/widget';

interface Props {
    works: CardModel[];
    total?: number;
    className?: string;
}

const pluralize = (n: number, one: string, few: string, many: string): string => {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
    return many;
};

export const ProfileWorks = ({ works, total, className }: Props) => {
    const count = total ?? works.length;
    const titleId = React.useId();
    const isEmpty = works.length === 0;

    return (
        <section aria-labelledby={titleId} className={cn('flex flex-col gap-4', className)}>
            <div className="flex flex-col gap-3 pl-1 sm:flex-row sm:items-end sm:justify-between">
                <h2 id={titleId} className="text-sm font-medium text-text-secondary">
                    Найдено{' '}
                    <span className="font-semibold text-text-primary">
                        {count.toLocaleString('ru-RU')}
                    </span>{' '}
                    {pluralize(count, 'работа', 'работы', 'работ')}
                </h2>
            </div>

            <div className="flex flex-col gap-6 min-[900px]:flex-row min-[900px]:items-start min-[900px]:gap-8">
                <div className="w-full shrink-0 min-[900px]:w-fit">
                    <FilterCatalog className="min-[900px]:sticky min-[900px]:top-6" />
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-8">
                    {isEmpty ? (
                        <NoFoundNotification message="Работы не найдены" />
                    ) : (
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 min-[900px]:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
                            {works.map((item, idx) => (
                                <Card
                                    key={item.id}
                                    data={item}
                                    priority={idx < 6}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};
