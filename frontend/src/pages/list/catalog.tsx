import { useCallback, useMemo, useState } from "react";
import { Card, Title } from "@/component/ui";
import { CatalogLoading, ErrorNotification, FilterCatalog } from "@/component/widget";
import { Layout } from "@/component/core";
import { DynamicPagination } from "@/component/core";
import type { Card as CardModel, filterFormSchema } from "@/model";
import { cardService } from "@/service";

export const Catalog = () => {
    const [filters, setFilters] = useState<filterFormSchema>({});

    const handleFilterChange = useCallback((values: filterFormSchema) => {
        setFilters(values);
    }, []);

    const param = useMemo(
        () => ({
            search: filters.search ?? "",
            skip: 0,
            take: 10,
            categoryId: filters.categoryId ?? null,
            subCategoryId: filters.subCategoryId ?? null,
            tagIds: filters.tags ?? null,
        }),
        [filters]
    );

    return (
        <Layout
            breadcrumbs={[{ label: 'Главная', href: '/' }, { label: 'Каталог' }]}
        >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <Title as="h1" size="xl" className="font-bold tracking-tight text-platinum">
                    Каталог
                </Title>

                <div className="text-sm font-medium text-text-secondary">
                    Найдено <span className="font-semibold text-text-primary">0</span> работы
                </div>
            </div>

            <div className="flex flex-col gap-6 min-[900px]:flex-row min-[900px]:gap-8 min-[900px]:items-start">
                <div className="w-full shrink-0 min-[900px]:w-fit">
                    <FilterCatalog
                        className="min-[900px]:sticky min-[900px]:top-6"
                        onChange={handleFilterChange}
                    />
                </div>

                <div className="flex min-w-0 flex-1 flex-col">
                    <DynamicPagination
                        fn={cardService.list}
                        param={param}
                        className='grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 min-[900px]:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 transition duration-1000'
                        arrayKey='cards'
                        ErrorNotification={() => <ErrorNotification
                            title="Каталог"
                            message="Не удалось загрузить каталог"
                            onRetry={() => window.location.reload()}
                        />}
                        Loading={CatalogLoading}
                        renderItem={(card: CardModel) => <Card data={card} />}
                    />
                </div>
            </div>
        </Layout>
    );
};
