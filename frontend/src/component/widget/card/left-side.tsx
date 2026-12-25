import * as React from 'react';
import { Link } from 'react-router-dom';
import { Button, ImageGallery } from '@/component/ui';
import { EditIcon, FawIcon, TrashIcon } from '@/assets/icon';
import { ViewAuthor } from '@/component/core/protected';
import { cn } from '@/lib/func';
import type { Card } from '@/model';

interface Props {
    card: Card;
    className?: string;
    onFavorite?: () => void;
    onDelete?: () => void;
    favoriteActive?: boolean;
}

export const LeftSide = ({ card, className, onFavorite, onDelete, favoriteActive }: Props) => {
    const images = React.useMemo(
        () => [card.label, ...(card.gallery ?? [])].filter((x): x is string => !!x),
        [card.label, card.gallery],
    );

    const editHref = `/redactor-card/${encodeURIComponent(card.category?.name ?? '')}/?id=${card.id}`;

    return (
        <div className={cn('flex flex-col gap-4', className)}>
            <ImageGallery images={images} alt={card.name} />

            <div className="flex flex-wrap gap-3">
                <Button
                    variant="secondary"
                    size="sm"
                    onClick={onFavorite}
                    aria-label={favoriteActive ? 'Убрать из избранного' : 'В избранное'}
                    aria-pressed={favoriteActive}
                >
                    <FawIcon />
                </Button>

                <ViewAuthor reverse payload_id={card.author?.id ?? null}>
                    <Link
                        to={editHref}
                        aria-label="Редактировать"
                        className="inline-flex"
                    >
                        <Button variant="secondary" size="sm" tabIndex={-1} aria-hidden="true">
                            <EditIcon />
                        </Button>
                    </Link>
                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={onDelete}
                        aria-label="Удалить"
                    >
                        <TrashIcon />
                    </Button>
                </ViewAuthor>
            </div>
        </div>
    );
};
