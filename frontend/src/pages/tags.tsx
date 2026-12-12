import { useCallback, useMemo, useState } from "react";
import { Layout } from "@/component/core";
import { Title } from "@/component/ui/title";
import { Button, StatBadge, TagCard } from "@/component/ui";
import { useModal, useMutationRequest, useDebounce } from "@/lib/hook";
import { tagService } from "@/service";
import {
    ConfirmModal,
    CreateTagModal,
    NoFoundNotification,
    TagLoading,
} from "@/component/widget";
import { ControlledSearch } from "@/component/ui";
import { handleRequest, toast_ } from "@/lib/func";
import type { Tag } from "@/model";

export const Tags = () => {
    const { open } = useModal();

    const [tags, loading, , { deleteItem, pushItem }] =
        useMutationRequest<Tag>(() =>
            tagService.list().then((r) => r.tags ?? [])
        );

    // сырое значение — для инпута (мгновенный отклик)
    const [rawSearch, setRawSearch] = useState("");
    // дебаунсенное — для фильтрации
    const search = useDebounce(rawSearch, 300);

    /* ---------- Локальная фильтрация с дебаунсом ---------- */
    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return tags;
        return tags.filter((tag) => tag.name.toLowerCase().includes(q));
    }, [tags, search]);

    const isEmpty = useMemo(
        () => !loading && filtered.length === 0,
        [filtered, loading]
    );

    const handleSearch = useCallback((value: string) => {
        setRawSearch(value);
    }, []);

    const handleCreate = () => {
        open(CreateTagModal, {
            onSuccess: (created) => {
                pushItem(created);
                toast_("Тэг создан");
            },
            onClose: () => { }
        });
    };

    const handleDelete = (tag: Tag) => {
        open(ConfirmModal, {
            title: `Удалить тэг "${tag.name}"?`,
            onConfirm: async () => {
                await handleRequest({
                    data: { id: tag.id },
                    fetch: (d) => tagService.delete(d.id),
                    callback: () => {
                        deleteItem(tag);
                        toast_("Тэг удалён");
                    },
                });
            },
        });
    };

    return (
        <Layout
            breadcrumbs={[
                { label: "Главная", href: "/" },
                { label: "Тэги", href: "/tags" },
            ]}
        >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <Title
                        as="h1"
                        size="xl"
                        className="font-bold tracking-tight text-platinum"
                    >
                        Тэги
                    </Title>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-text-secondary">
                        Управление тэгами: создание и удаление. Обновление не
                        поддерживается.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <Button onClick={handleCreate}>Добавить тэг</Button>
                    <StatBadge label="Тэгов" value={filtered.length} />
                </div>
            </div>

            <div className="mt-4">
                <ControlledSearch
                    value={rawSearch}
                    setValue={handleSearch}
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
