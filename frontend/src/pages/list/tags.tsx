import * as React from 'react';
import { Layout } from '@/component/core';
import { Title } from '@/component/ui/title';
import { Button, StatBadge, TagCard, ControlledSearch } from '@/component/ui';
import { useMutationRequest, useDebounce } from '@/lib/hook';
import { tagService } from '@/service';
import {
    ConfirmModal,
    CreateTagModal,
    NoFoundNotification,
    TagLoading,
} from '@/component/widget';
import { handleRequest, toast_ } from '@/lib/func';
import type { Tag } from '@/model';
import { useModal } from '@/store';

export const Tags = () => {
    const { open, close } = useModal();

    const { items: tags, loading, actions: { deleteItem, pushItem } } =
        useMutationRequest<undefined, { tags: Tag[] | null }, Tag>(
            () => tagService.list(),
            'tags',
            { items: [] },
        );

    const [rawSearch, setRawSearch] = React.useState('');
    const search = useDebounce(rawSearch, 300);

    const filtered = React.useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return tags;
        return tags.filter((tag) => tag.name.toLowerCase().includes(q));
    }, [tags, search]);

    const isEmpty = !loading && filtered.length === 0;

    const handleCreate = React.useCallback(() => {
        open(CreateTagModal, {
            onSuccess: (created) => {
                pushItem(created);
                toast_('Тег создан');
                close();
            },
            onClose: () => { },
        });
    }, [open, close, pushItem]);

    const handleDelete = React.useCallback(
        (tag: Tag) => {
            open(ConfirmModal, {
                title: `Удалить тег "${tag.name}"?`,
                onConfirm: async () => {
                    try {
                        await handleRequest({
                            data: { id: tag.id },
                            fetch: (d) => tagService.delete(d.id),
                            callback: () => {
                                deleteItem(tag);
                                toast_('Тег удалён');
                            },
                        });
                    } finally {
                        close();
                    }
                },
            });
        },
        [open, close, deleteItem],
    );

    return (
        <Layout
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Теги', href: '/tags' },
            ]}
        >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <Title
                        as="h1"
                        size="xl"
                        className="font-bold tracking-tight text-platinum"
                    >
                        Теги
                    </Title>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-text-secondary">
                        Управление тегами: создание и удаление. Обновление не
                        поддерживается.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <Button onClick={handleCreate}>Добавить тег</Button>
                    <StatBadge label="Тегов" value={filtered.length} />
                </div>
            </div>

            <div className="mt-4">
                <ControlledSearch
                    value={rawSearch}
                    setValue={setRawSearch}
                    placeholder="Поиск по названию"
                />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {loading ? (
                    <TagLoading />
                ) : isEmpty ? (
                    <NoFoundNotification
                        message={
                            search
                                ? `По запросу «${search}» ничего не найдено`
                                : undefined
                        }
                    />
                ) : (
                    filtered.map((tag) => (
                        <TagCard
                            key={tag.id}
                            tag={tag}
                            onDelete={handleDelete}
                        />
                    ))
                )}
            </div>
        </Layout>
    );
};
