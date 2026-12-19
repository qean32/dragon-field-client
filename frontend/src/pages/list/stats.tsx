import { useCallback, useMemo } from 'react';
import { Layout } from '@/component/core';
import { Title } from '@/component/ui/title';
import { Button, StatKitCard, StatBadge } from '@/component/ui';
import { statKitService, statService } from '@/service';
import { useMutationRequest } from '@/lib/hook';
import {
    ConfirmModal,
    NoFoundNotification,
    StatKitLoading,
    RedactorStatModal,
    RedactorStatKitModal,
} from '@/component/widget';
import { handleRequest, toast_ } from '@/lib/func';
import type { Stat, StatKit } from '@/model';
import { useModal } from '@/store';
import { modeEnum } from '@/config';

export const StatKits = () => {
    const { open, close } = useModal();

    const { items: kits, loading, actions: { deleteItem, pushItem, updateItem } } =
        useMutationRequest<undefined, { statKits: StatKit[] | null }, StatKit>(
            statKitService.list,
            'statKits',
            { items: [] },
        );

    const isEmpty = useMemo(
        () => !loading && kits.length === 0,
        [kits, loading],
    );

    const totalStats = useMemo(
        () => kits.reduce((acc, k) => acc + (k.stats?.length ?? 0), 0),
        [kits],
    );

    const handleCreate = useCallback(() => {
        open(RedactorStatKitModal, {
            mode: modeEnum.create,
            onSuccess: (created) => {
                pushItem(created);
                toast_('Набор статов создан');
                close();
            },
            onClose: close,
        });
    }, [open, close, pushItem]);

    const handleUpdate = useCallback(
        (kit: StatKit) => {
            open(RedactorStatKitModal, {
                statKitId: kit.id,
                mode: modeEnum.update,
                onSuccess: (updated) => {
                    updateItem(updated);
                    toast_('Набор статов обновлён');
                    close();
                },
                onClose: close,
            });
        },
        [open, close, updateItem],
    );

    const handleDelete = useCallback(
        (kit: StatKit) => {
            open(ConfirmModal, {
                title: `Удалить набор "${kit.name}"?`,
                onConfirm: async () => {
                    await handleRequest({
                        data: { id: kit.id },
                        fetch: (d) => statKitService.delete(d.id),
                        callback: () => {
                            deleteItem(kit);
                            toast_('Набор статов удалён');
                        },
                    });
                    close();
                },
            });
        },
        [open, close, deleteItem],
    );

    const handleCreateStat = useCallback(() => {
        open(RedactorStatModal, {
            mode: modeEnum.create,
            onSuccess: () => {
                toast_('Стат создан');
                close();
            },
            onClose: close,
        });
    }, [open, close]);

    const handleDeleteStat = useCallback(
        (kit: StatKit, stat: Stat) => {
            open(ConfirmModal, {
                title: `Удалить стат "${stat.name}" из набора "${kit.name}"?`,
                onConfirm: async () => {
                    await handleRequest({
                        data: { id: stat.id },
                        fetch: (d) => statService.delete(d.id),
                        callback: () => {
                            updateItem({
                                ...kit,
                                stats:
                                    kit.stats?.filter((s) => s.id !== stat.id) ??
                                    [],
                            });
                            toast_('Стат удалён');
                        },
                    });
                    close();
                },
            });
        },
        [open, close, updateItem],
    );

    const handleUpdateStat = useCallback(
        (kit: StatKit, stat: Stat) => {
            open(RedactorStatModal, {
                mode: modeEnum.update,
                statId: stat.id,
                onSuccess: (updated) => {
                    updateItem({
                        ...kit,
                        stats:
                            kit.stats?.map((s) =>
                                s.id === updated.id ? updated : s,
                            ) ?? [],
                    });
                    toast_('Стат обновлён');
                    close();
                },
                onClose: close,
            });
        },
        [open, close, updateItem],
    );

    return (
        <Layout
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Наборы статов', href: '/stat-kits' },
            ]}
        >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <Title
                        as="h1"
                        size="xl"
                        className="font-bold tracking-tight text-platinum"
                    >
                        Наборы статов
                    </Title>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-text-secondary">
                        Управление наборами статов: создание, редактирование и
                        удаление.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <Button onClick={handleCreate}>Добавить набор</Button>
                    <Button variant="ghost" onClick={handleCreateStat}>
                        Создать стат
                    </Button>
                    <StatBadge label="Наборов" value={kits.length} />
                    <StatBadge label="Статов" value={totalStats} />
                </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {loading ? (
                    <StatKitLoading />
                ) : isEmpty ? (
                    <NoFoundNotification />
                ) : (
                    kits.map((kit) => (
                        <StatKitCard
                            key={kit.id}
                            kit={kit}
                            onUpdateStat={handleUpdateStat}
                            onUpdate={handleUpdate}
                            onDelete={handleDelete}
                            onDeleteStat={handleDeleteStat}
                        />
                    ))
                )}
            </div>
        </Layout>
    );
};
