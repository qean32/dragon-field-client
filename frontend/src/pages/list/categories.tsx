import { useCallback, useMemo } from 'react';
import { Layout } from '@/component/core';
import { Title } from '@/component/ui/title';
import { Button, CategoryCard, StatBadge } from '@/component/ui';
import { categoryService } from '@/service';
import type { Category, SubCategory } from '@/model';
import { useMutationRequest } from '@/lib/hook';
import {
    CategoriesLoading,
    ConfirmModal,
    CreateCategoryModal,
    CreateSubCategoryModal,
    NoFoundNotification,
} from '@/component/widget';
import { handleRequest, toast_ } from '@/lib/func';
import { useModal } from '@/store';

export const Categories = () => {
    const { open, close } = useModal();

    const { items: categories, loading, actions: { deleteItem, pushItem, updateItem } } =
        useMutationRequest<undefined, { categories: Category[] | null }, Category>(
            () => categoryService.list(),
            'categories',
            { items: [] },
        );

    const isEmpty = useMemo(
        () => !loading && categories.length === 0,
        [categories, loading],
    );

    const totalSubs = useMemo(
        () =>
            categories.reduce(
                (acc, c) => acc + (c.subCategories?.length ?? 0),
                0,
            ),
        [categories],
    );

    const handleCreateCategory = useCallback(() => {
        open(CreateCategoryModal, {
            onSuccess: (created) => {
                pushItem(created);
                toast_('Категория создана');
                close();
            },
            onClose: close,
        });
    }, [open, close, pushItem]);

    const handleCreateSubCategory = useCallback(
        (category: Category) => {
            open(CreateSubCategoryModal, {
                categoryId: category.id,
                categoryName: category.name,
                onSuccess: (createdSub) => {
                    updateItem({
                        ...category,
                        subCategories: [
                            ...(category.subCategories ?? []),
                            createdSub,
                        ],
                    });
                    close();
                },
                onClose: close,
            });
        },
        [open, close, updateItem],
    );

    const handleDeleteCategory = useCallback(
        (category: Category) => {
            open(ConfirmModal, {
                title: `Удалить категорию "${category.name}"?`,
                onConfirm: async () => {
                    await handleRequest({
                        data: { id: category.id },
                        fetch: (d) => categoryService.delete(d.id),
                        callback: () => {
                            deleteItem(category);
                            toast_('Категория удалена');
                        },
                    });
                    close();
                },
            });
        },
        [open, close, deleteItem],
    );

    const handleDeleteSubCategory = useCallback(
        (category: Category, sub: SubCategory) => {
            open(ConfirmModal, {
                title: `Удалить подкатегорию "${sub.name}"?`,
                onConfirm: async () => {
                    await handleRequest({
                        data: { id: sub.id },
                        fetch: (d) => categoryService.deleteSub(d.id),
                        callback: () => {
                            updateItem({
                                ...category,
                                subCategories:
                                    category.subCategories?.filter(
                                        (sc) => sc.id !== sub.id,
                                    ) ?? [],
                            });
                            toast_('Подкатегория удалена');
                        },
                    });
                    close();
                },
            });
        },
        [open, close, updateItem],
    );

    return (
        <Layout
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Категории', href: '/categories' },
            ]}
        >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <Title
                        as="h1"
                        size="xl"
                        className="font-bold tracking-tight text-platinum"
                    >
                        Категории
                    </Title>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-text-secondary">
                        Управление структурой каталога: категории и вложенные
                        подкатегории.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <Button onClick={handleCreateCategory}>
                        Добавить категорию
                    </Button>
                    <StatBadge label="Категорий" value={categories.length} />
                    <StatBadge label="Подкатегорий" value={totalSubs} />
                </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {loading ? (
                    <CategoriesLoading />
                ) : isEmpty ? (
                    <NoFoundNotification />
                ) : (
                    categories.map((category) => (
                        <CategoryCard
                            key={category.id}
                            category={category}
                            onDeleteCategory={handleDeleteCategory}
                            onDeleteSub={handleDeleteSubCategory}
                            onCreateSub={handleCreateSubCategory}
                        />
                    ))
                )}
            </div>
        </Layout>
    );
};
