import { useCallback, useMemo } from 'react';
import { Layout } from '@/component/core';
import { Button, CategoryCard, PageHeader, StatBadge } from '@/component/ui';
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
import { useCategories, useModal } from '@/store';

export const Categories = () => {
    const { open, close } = useModal();
    const { refetch } = useCategories();

    const { items: categories, loading, actions: { deleteItem, pushItem, updateItem } } =
        useMutationRequest<undefined, { data: Category[] | null }, Category>(
            categoryService.list,
            'data',
            { items: [] },
        );

    const isEmpty = useMemo(
        () => false,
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
                close();
                refetch();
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
                    refetch();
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
                variant: 'danger',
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
                    refetch();
                },
            });
        },
        [open, close, deleteItem],
    );

    const handleDeleteSubCategory = useCallback(
        (category: Category, sub: SubCategory) => {
            open(ConfirmModal, {
                title: `Удалить подкатегорию "${sub.name}"?`,
                variant: 'danger',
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
                    refetch();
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
            <PageHeader
                title="Категории"
                description="Управление структурой каталога: категории и вложенные подкатегории."
                actions={
                    <div className="flex items-center gap-2">
                        <Button onClick={handleCreateCategory}>
                            Добавить категорию
                        </Button>
                        <StatBadge label="Категорий" value={categories.length} />
                        <StatBadge label="Подкатегорий" value={totalSubs} />
                    </div>
                }
            />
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
