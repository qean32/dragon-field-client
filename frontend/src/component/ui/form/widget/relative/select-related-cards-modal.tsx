import { useCallback, useId, useMemo, useState } from 'react';
import { Button, ControlledSearch } from '@/component/ui';
import { CatalogLoading, ErrorNotification } from '@/component/widget';
import { DialogShell, DynamicPagination } from '@/component/core';
import { cardService, type CardFilters } from '@/service';
import type { Card as CardModel } from '@/model';
import { ListResult } from '../../../../../../bindings/dfforge/pkg/service';
import { SelectCard } from './select-card';

interface Props {
    selected: CardModel[];
    excludeId?: number;
    onClose: () => void;
    onConfirm: (cards: CardModel[]) => void;
}

const take = 12;

export const SelectRelatedCardsModal = ({
    selected,
    excludeId,
    onClose,
    onConfirm,
}: Props) => {
    const [rawSearch, setRawSearch] = useState('');
    const [draft, setDraft] = useState<CardModel[]>(selected);

    const selectedIds = useMemo(() => new Set(draft.map((c) => c.id)), [draft]);

    const param = useMemo(
        () => ({
            search: rawSearch,
            skip: 0,
            take,
            categoryId: null,
            subCategoryId: null,
            tagIds: [],
        }),
        [rawSearch],
    );

    const handleToggle = useCallback((card: CardModel) => {
        setDraft((prev) =>
            prev.some((c) => c.id === card.id)
                ? prev.filter((c) => c.id !== card.id)
                : [...prev, card],
        );
    }, []);

    const renderItem = useCallback(
        (card: CardModel) => {
            if (card.id === excludeId) return null;
            return (
                <SelectCard
                    data={card}
                    selected={selectedIds.has(card.id)}
                    onToggle={handleToggle}
                />
            );
        },
        [excludeId, selectedIds, handleToggle],
    );

    const renderError = useCallback(
        () => (
            <ErrorNotification
                title="Связанные карточки"
                message="Не удалось загрузить карточки"
                onRetry={() => window.location.reload()}
            />
        ),
        [],
    );

    return (
        <DialogShell
            titleId={useId()}
            title="Выбор связанных карточек"
            onClose={onClose}
            className="flex h-[85vh] w-full max-w-300 flex-col gap-4"
        >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="w-full sm:max-w-sm">
                    <ControlledSearch
                        value={rawSearch}
                        setValue={setRawSearch}
                        placeholder="Поиск по названию"
                    />
                </div>
                <div className="text-sm text-smoke-muted">
                    Выбрано: <span className="font-semibold text-smoke">{draft.length}</span>
                </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto pr-1">
                <DynamicPagination<CardModel, CardFilters, ListResult>
                    fatchFn={cardService.list}
                    param={param}
                    className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-5"
                    totalKey="total"
                    ErrorNotification={renderError}
                    Loading={CatalogLoading}
                    renderItem={renderItem}
                />
            </div>

            <div className="flex shrink-0 justify-end gap-2 border-t border-border-hover/60 pt-3">
                <Button variant="ghost" type="button" onClick={onClose}>
                    Отмена
                </Button>
                <Button
                    type="button"
                    variant="secondary"
                    onClick={() => onConfirm(draft)}
                >
                    Выбрать ({draft.length})
                </Button>
            </div>
        </DialogShell>
    );
};
