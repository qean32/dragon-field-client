import { useCallback, useMemo } from 'react';
import { Layout } from '@/component/core';
import { Button, ComplitedPatternCard, StatBadge, PageHeader } from '@/component/ui';
import { useMutationRequest } from '@/lib/hook';
import {
    ComplitedPatternLoading,
    ConfirmModal,
    NoFoundNotification,
    RedactorComplitedModal,
} from '@/component/widget';
import { handleRequest, toast_ } from '@/lib/func';
import type { ComplitedAttributePattern } from '@/model';
import { modeEnum } from '@/config';
import { useAttributes, useModal } from '@/store';
import { complitedService } from '@/service';

export const ComplitedPatterns = () => {
    const { open, close } = useModal();
    const { refetch } = useAttributes();

    const { items: patterns, loading, actions: { deleteItem, pushItem, updateItem } } =
        useMutationRequest<undefined, { data: ComplitedAttributePattern[] | null }, ComplitedAttributePattern>(
            complitedService.list,
            'data',
            { items: [] },
        );

    const isEmpty = useMemo(
        () => !loading && patterns.length === 0,
        [patterns, loading],
    );

    const handleCreate = useCallback(() => {
        open(RedactorComplitedModal, {
            mode: modeEnum.create,
            onSuccess: (created) => {
                pushItem(created);
                toast_('Заполненный набор создан');
                close();
                refetch();
            },
            onClose: close,
        });
    }, [open, close, pushItem, refetch]);

    const handleUpdate = useCallback(
        (pattern: ComplitedAttributePattern) => {
            open(RedactorComplitedModal, {
                complitedId: pattern.id,
                mode: modeEnum.update,
                onSuccess: (updated) => {
                    updateItem(updated);
                    toast_('Заполненный набор обновлён');
                    close();
                    refetch();
                },
                onClose: close,
            });
        },
        [open, close, updateItem, refetch],
    );

    const handleDelete = useCallback(
        (pattern: ComplitedAttributePattern) => {
            open(ConfirmModal, {
                title: `Удалить заполненный набор #${pattern.id}?`,
                variant: 'danger',
                onConfirm: async () => {
                    await handleRequest({
                        data: { id: pattern.id },
                        fetch: (d) => complitedService.delete(d.id),
                        callback: () => {
                            deleteItem(pattern);
                            toast_('Заполненный набор удалён');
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
                { label: 'Заполненные наборы', href: '/complited-patterns' },
            ]}
        >
            <PageHeader
                title="Заполненные наборы"
                description="Управление заполненными наборами атрибутов: создание, редактирование и удаление."
                actions={
                    <div className="flex flex-wrap items-center gap-2">
                        <Button onClick={handleCreate}>Добавить набор</Button>
                        <StatBadge label="Наборов" value={patterns.length} />
                    </div>
                }
            />

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {loading ? (
                    <ComplitedPatternLoading />
                ) : isEmpty ? (
                    <NoFoundNotification />
                ) : (
                    patterns.map((pattern) => (
                        <ComplitedPatternCard
                            key={pattern.id}
                            pattern={pattern}
                            onUpdate={handleUpdate}
                            onDelete={handleDelete}
                        />
                    ))
                )}
            </div>
        </Layout>
    );
};
