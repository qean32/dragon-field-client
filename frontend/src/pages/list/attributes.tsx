import { useCallback, useMemo } from 'react';
import { Layout } from '@/component/core';
import { Button, AttributePatternCard, StatBadge, PageHeader } from '@/component/ui';
import { useMutationRequest } from '@/lib/hook';
import {
    ConfirmModal,
    NoFoundNotification,
} from '@/component/widget';
import { handleRequest, toast_ } from '@/lib/func';
import type { Attribute, AttributePattern } from '@/model';
import { modeEnum } from '@/config';
import { useAttributes, useModal } from '@/store';
import { attributePatternService, attributeService } from '@/service';
import { RedactorAttributePatternModal } from '@/component/widget/modal/redactor/redactor-attributepattern';
import { RedactorAttributeModal } from '@/component/widget/modal/redactor/redactor-attribute';
import { AttributePatternLoading } from '@/component/widget/skeleton/loading/attributepattern-loading';

export const AttributePatterns = () => {
    const { open, close } = useModal();
    const { refetch } = useAttributes()

    const { items: patterns, loading, actions: { deleteItem, pushItem, updateItem } } =
        useMutationRequest<undefined, { data: AttributePattern[] | null }, AttributePattern>(
            attributePatternService.list,
            'data',
            { items: [] },
        );

    const isEmpty = useMemo(
        () => !loading && patterns.length === 0,
        [patterns, loading],
    );

    const totalAttributes = useMemo(
        () => patterns.reduce((acc, k) => acc + (k.attributes?.length ?? 0), 0),
        [patterns],
    );

    const handleCreate = useCallback(() => {
        open(RedactorAttributePatternModal, {
            mode: modeEnum.create,
            onSuccess: (created) => {
                pushItem(created);
                toast_('Набор атрибутов создан');
                close();
                refetch()
            },
            onClose: close,
        });
    }, [open, close, pushItem]);

    const handleUpdate = useCallback(
        (pattern: AttributePattern) => {
            open(RedactorAttributePatternModal, {
                AttributePatternId: pattern.id,
                mode: modeEnum.update,
                onSuccess: (updated) => {
                    updateItem(updated);
                    toast_('Набор атрибутов обновлён');
                    close();
                    refetch()
                },
                onClose: close,
            });
        },
        [open, close, updateItem],
    );

    const handleDelete = useCallback(
        (pattern: AttributePattern) => {
            open(ConfirmModal, {
                title: `Удалить набор "${pattern.name}"?`,
                variant: 'danger',
                onConfirm: async () => {
                    await handleRequest({
                        data: { id: pattern.id },
                        fetch: (d) => attributePatternService.delete(d.id),
                        callback: () => {
                            deleteItem(pattern);
                            toast_('Набор атрибутов удалён');
                        },
                    });
                    close();
                    refetch()
                },
            });
        },
        [open, close, deleteItem],
    );

    const handleCreateStat = useCallback(() => {
        open(RedactorAttributeModal, {
            mode: modeEnum.create,
            onSuccess: () => {
                toast_('Атрибут создан');
                close();
                refetch()
            },
            onClose: close,
        });
    }, [open, close]);
    
    const handleDeleteStat = useCallback(
        (pattern: AttributePattern, attribute: Attribute) => {
            open(ConfirmModal, {
                title: `Удалить атрибут "${attribute.name}" из набора "${pattern.name}"?`,
                variant: 'danger',
                onConfirm: async () => {
                    await handleRequest({
                        data: { id: attribute.id },
                        fetch: (d) => attributeService.delete(d.id),
                        callback: () => {
                            updateItem({
                                ...pattern,
                                attributes:
                                    pattern.attributes?.filter((s) => s.id !== attribute.id) ??
                                    [],
                            });
                            toast_('Атрибут удалён');
                        },
                    });
                    close();
                    refetch()
                },
            });
        },
        [open, close, updateItem],
    );

    const handleUpdateStat = useCallback(
        (pattern: AttributePattern, attribute: Attribute) => {
            open(RedactorAttributeModal, {
                mode: modeEnum.update,
                statId: attribute.id,
                onSuccess: (updated) => {
                    updateItem({
                        ...pattern,
                        attributes:
                            pattern.attributes?.map((s) =>
                                s.id === updated.id ? updated : s,
                            ) ?? [],
                    });
                    toast_('Атрибут обновлён');
                    close();
                    refetch()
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
                { label: 'Наборы атрибутов', href: '/attribute-patterns' },
            ]}
        >
            <PageHeader
                title="Наборы атрибутов"
                description="Управление наборами атрибутов: создание, редактирование и удаление."
                actions={
                    <div className="flex flex-wrap items-center gap-2">
                        <Button onClick={handleCreate}>Добавить набор</Button>
                        <Button variant="ghost" onClick={handleCreateStat}>
                            Создать атрибут
                        </Button>
                        <StatBadge label="Наборов" value={patterns.length} />
                        <StatBadge label="Атрибутов" value={totalAttributes} />
                    </div>
                }
            />

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {loading ? (
                    <AttributePatternLoading />
                ) : isEmpty ? (
                    <NoFoundNotification />
                ) : (
                    patterns.map((pattern) => (
                        <AttributePatternCard
                            key={pattern.id}
                            pattern={pattern}
                            onUpdateStat={handleUpdateStat}
                            onUpdate={handleUpdate}
                            onDelete={handleDelete}
                            onDeleteStat={handleDeleteStat}
                        />
                    ))
                )}
            </div>
        </Layout >
    );
};
