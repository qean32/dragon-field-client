import { useCallback, useEffect, useMemo, useState } from 'react';
import { useController } from 'react-hook-form';
import { Button, FormSectionTitle } from '@/component/ui';
import { useModal } from '@/store';
import type { Card as CardModel } from '@/model';
import { getStaticUrl } from '@/lib/func';
import { cardService } from '@/service';
import { SelectRelatedCardsModal } from './select-related-cards-modal';

interface Props {
    name?: string;
    excludeId?: number;
    initialCards?: CardModel[];
    className?: string;
}

export const SelectRelatedCards = ({
    name = 'relatedIds',
    excludeId,
    initialCards = [],
    className,
}: Props) => {
    const { field } = useController({ name });
    const { open, close } = useModal();
    const [cards, setCards] = useState<CardModel[]>(initialCards);

    const ids = useMemo(
        () => ((field.value as number[] | undefined) ?? []).filter((v) => Number.isFinite(v)),
        [field.value],
    );

    // Синхронизация с initialCards (например, при загрузке карточки в режиме update)
    useEffect(() => {
        if (initialCards.length > 0) {
            setCards(initialCards);
        }
    }, [initialCards]);

    // Если в поле есть id, которых нет в локальном списке, догружаем их
    useEffect(() => {
        const known = new Set(cards.map((c) => c.id));
        const missing = ids.filter((id) => !known.has(id));
        if (missing.length === 0) return;

        let cancelled = false;
        (async () => {
            const loaded = await Promise.all(
                missing.map(async (id) => {
                    try {
                        return await cardService.get(id);
                    } catch {
                        return null;
                    }
                }),
            );
            if (cancelled) return;
            const valid = loaded.filter((c): c is CardModel => Boolean(c));
            if (valid.length > 0) {
                setCards((prev) => {
                    const map = new Map(prev.map((c) => [c.id, c]));
                    valid.forEach((c) => map.set(c.id, c));
                    return [...map.values()];
                });
            }
        })();

        return () => {
            cancelled = true;
        };
    }, [ids, cards]);

    const handleOpen = useCallback(() => {
        open(SelectRelatedCardsModal, {
            selected: cards.filter((c) => ids.includes(c.id)),
            excludeId,
            onClose: close,
            onConfirm: (picked: CardModel[]) => {
                setCards(picked);
                field.onChange(picked.map((c) => c.id));
                close();
            },
        });
    }, [open, close, cards, ids, excludeId, field]);

    const handleRemove = useCallback(
        (id: number) => {
            setCards((prev) => prev.filter((c) => c.id !== id));
            field.onChange(ids.filter((v) => v !== id));
        },
        [field, ids],
    );

    const visibleCards = useMemo(
        () => cards.filter((c) => ids.includes(c.id)),
        [cards, ids],
    );

    return (
        <div className={className}>
            <div className="mb-2 flex items-center justify-between gap-2">
                <FormSectionTitle>Связанные карточки</FormSectionTitle>
                <Button type="button" variant="secondary" size="sm" onClick={handleOpen}>
                    Выбрать карточки
                </Button>
            </div>

            {visibleCards.length === 0 ? (
                <p className="text-sm text-smoke-muted">
                    Связанные карточки не выбраны.
                </p>
            ) : (
                <ul className="flex flex-col gap-1.5">
                    {visibleCards.map((card) => {
                        const rawImage = card.label || card.gallery?.find(Boolean) || null;
                        const image = rawImage ? getStaticUrl(rawImage) : null;

                        return (
                            <li
                                key={card.id}
                                className="flex items-center gap-3 rounded-lg bg-dark-primary px-2 py-1.5"
                            >
                                <div className="h-10 w-8 shrink-0 overflow-hidden rounded bg-dark-card">
                                    {image ? (
                                        <img
                                            src={image}
                                            alt=""
                                            className="h-full w-full object-cover object-top"
                                        />
                                    ) : null}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm text-smoke">{card.name}</p>
                                    <p className="truncate text-xs text-smoke-muted">
                                        #{card.id}
                                    </p>
                                </div>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleRemove(card.id)}
                                    aria-label={`Убрать ${card.name}`}
                                    className="text-xs text-smoke-muted hover:text-red-400"
                                >
                                    Убрать
                                </Button>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
};
