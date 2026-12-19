import { useCallback, useMemo, useState } from 'react';
import { Card, Title } from '@/component/ui';
import { CatalogLoading, ErrorNotification, FilterCatalog } from '@/component/widget';
import { Layout, DynamicPagination } from '@/component/core';
import type { Card as CardModel, filterFormSchema } from '@/model';
import { cardService, type CardFilters } from '@/service';
import type { CardListResult } from '../../../bindings/dfclient/pkg/service';

const take = 10;

export const Catalog = () => {
    const [filters, setFilters] = useState<filterFormSchema>({});

    const handleFilterChange = useCallback((values: filterFormSchema) => {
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
        }),
        [filters],
    );

    const handleErrorRetry = useCallback(() => {
        window.location.reload();
    }, []);

    const renderCard = useCallback((card: CardModel) => <Card data={card} />, []);

    const renderError = useCallback(
        () => (
            <ErrorNotification
                title="Каталог"
                message="Не удалось загрузить каталог"
                onRetry={handleErrorRetry}
            />
        ),
        [handleErrorRetry],
    );

    return (
        <Layout
            breadcrumbs={[{ label: 'Главная', href: '/' }, { label: 'Каталог' }]}
        >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <Title
                    as="h1"
                    size="xl"
                    className="font-bold tracking-tight text-platinum"
                >
                    Каталог
                </Title>

                <div className="text-sm font-medium text-text-secondary">
                    Найдено{' '}
                    <span className="font-semibold text-text-primary">0</span>{' '}
                    работы
                </div>
            </div>

            <div className="flex flex-col gap-6 min-[900px]:flex-row min-[900px]:items-start min-[900px]:gap-8">
                <div className="w-full shrink-0 min-[900px]:w-fit">
                    <FilterCatalog
                        className="min-[900px]:sticky min-[900px]:top-6"
                        onChange={handleFilterChange}
                    />
                </div>

                <div className="flex min-w-0 flex-1 flex-col">
                    <DynamicPagination<CardModel, CardFilters, CardListResult>
                        fatchFn={cardService.list}
                        param={param}
                        className="grid grid-cols-2 gap-4 transition duration-1000 sm:grid-cols-3 md:gap-5 min-[900px]:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6"
                        arrayKey="cards"
                        totalKey="total"
                        ErrorNotification={renderError}
                        Loading={CatalogLoading}
                        renderItem={renderCard}
                    />
                </div>
            </div>
        </Layout>
    );
};
