import * as React from 'react';
import { Layout } from '@/component/core';
import { Button, StatBadge, TagCard, ControlledSearch, PageHeader } from '@/component/ui';
import { useMutationRequest, useDebounce, useLocalFilter } from '@/lib/hook';
import { tagService } from '@/service';
import {
    ConfirmModal,
    CreateTagModal,
    NoFoundNotification,
    TagLoading,
} from '@/component/widget';
import { handleRequest, toast_ } from '@/lib/func';
import type { Tag } from '@/model';
import { useModal, useTags } from '@/store';

interface TagOption {
    value: number;
    label: string;
    tag: Tag;
}

export const Tags = () => {
    const { open, close } = useModal();
    const { refetch } = useTags();

    const { items: tags, loading, actions: { deleteItem, pushItem } } =
        useMutationRequest<undefined, { data: Tag[] | null }, Tag>(
            () => tagService.list(),
            'data',
            { items: [] },
        );

    const [rawSearch, setRawSearch] = React.useState('');
    const search = useDebounce(rawSearch, 300);

    const tagOptions = React.useMemo<TagOption[]>(
        () => tags.map((tag) => ({ value: tag.id, label: tag.name, tag })),
        [tags],
    );

    const { filtered: filteredOptions, isEmpty: noMatches } = useLocalFilter<TagOption>({
        options: tagOptions,
        query: search,
        rank: true,
        getSearchText: (o) => o.label,
    });

    const filtered = React.useMemo(
        () => filteredOptions.map((o) => o.tag),
        [filteredOptions],
    );

    const isEmpty = !loading && noMatches;

    const handleCreate = React.useCallback(() => {
        open(CreateTagModal, {
            onSuccess: (created) => {
                pushItem(created);
                toast_('Тег создан');
                close();
                refetch();
            },
            onClose: () => { },
        });
    }, [open, close, pushItem, refetch]);

    const handleDelete = React.useCallback(
        (tag: Tag) => {
            open(ConfirmModal, {
                title: `Удалить тег "${tag.name}"?`,
                variant: 'danger',
                onConfirm: async () => {
                    await handleRequest({
                        data: { id: tag.id },
                        fetch: (d) => tagService.delete(d.id),
                        callback: () => {
                            deleteItem(tag);
                            toast_('Тег удалён');
                        },
                    });
                    close();
                    refetch();
                },
            });
        },
        [open, close, deleteItem, refetch],
    );

    return (
        <Layout
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Теги', href: '/tags' },
            ]}
        >
            <PageHeader
                title="Теги"
                description="Управление тегами: создание и удаление. Обновление не поддерживается."
                actions={
                    <>
                        <Button onClick={handleCreate}>Добавить тег</Button>
                        <StatBadge label="Тегов" value={filtered.length} />
                    </>
                }
            />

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
