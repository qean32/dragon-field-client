import { useCallback, useMemo, useState } from 'react';
import { Card } from '@/component/ui';
import {
    CatalogLoading,
    ErrorNotification,
    FilterCatalog,
} from '@/component/widget';
import { DynamicPagination } from '@/component/core';
import { cardService, type CardFilters } from '@/service';
import type { Card as CardModel, FilterFormSchema } from '@/model';
import type { ListResult } from '../../../../bindings/dfforge/pkg/service';
import { cn } from '@/lib/func';

interface Props {
    authorId: number;
    total?: number;
    className?: string;
    take?: number;
}

export const ProfileWorks = ({
    authorId,
    total,
    className,
    take = 10,
}: Props) => {
    const [filters, setFilters] = useState<FilterFormSchema>({});

    const handleFilterChange = useCallback((values: FilterFormSchema) => {
        setFilters(values);
    }, []);

    const param = useMemo(
        () => ({
            search: filters.search ?? '',
            skip: 0,
            take,
            categoryId: filters.categoryId ?? null,
            subCategoryId: filters.subCategoryId ?? null,
            tagIds: filters.tags ?? [],
            authorId,
        }),
        [filters, authorId, take],
    );

    const handleErrorRetry = useCallback(() => {
        window.location.reload();
    }, []);

    const renderCard = useCallback((card: CardModel) => <Card data={card} />, []);

    const renderError = useCallback(
        () => (
            <ErrorNotification
                title="Работы автора"
                message="Не удалось загрузить работы"
                onRetry={handleErrorRetry}
            />
        ),
        [handleErrorRetry],
    );

    return (
        <section className={cn('flex flex-col gap-6', className)}>
            <div className="flex flex-col gap-6 min-[900px]:flex-row min-[900px]:items-start min-[900px]:gap-8">
                <div className="w-full shrink-0 min-[900px]:w-fit">
                    <FilterCatalog
                        className="min-[900px]:sticky min-[900px]:top-6"
                        onChange={handleFilterChange}
                    />
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-8">
                    <DynamicPagination<CardModel, CardFilters, ListResult>
                        fatchFn={cardService.list}
                        param={param}
                        className="grid grid-cols-2 gap-4 transition duration-1000 sm:grid-cols-3 md:gap-5 min-[900px]:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6"
                        totalKey="total"
                        ErrorNotification={renderError}
                        Loading={CatalogLoading}
                        renderItem={renderCard}
                    />
                </div>
            </div>
        </section>
    );
};
