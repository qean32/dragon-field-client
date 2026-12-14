import {
    CreateCard,
    GetCard,
    GetCards,
    UpdateCard,
    DeleteCard,
} from '../../bindings/dfclient/pkg/service/cardservice';
import type {
    CardListResult,
    UpdateCardInput,
} from '../../bindings/dfclient/pkg/service/index';
import type { Card } from '../../bindings/dfclient/pkg/model/models';
import type { cardFormSchema } from '@/model';
import { toUploadInput } from '@/lib/func';

export interface CardFilters {
    skip?: number;
    take?: number;
    categoryId?: number | null;
    subCategoryId?: number | null;
    authorId?: number | null;
    search?: string | null;
    tagIds?: number[];
}

const DEFAULT_TAKE = 20;

export class CardService {
    async create(data: cardFormSchema): Promise<Card> {
        const label = data.label ? await toUploadInput(data.label) : null;
        const gallery = data.gallery?.length
            ? await Promise.all(data.gallery.map(toUploadInput))
            : null;

        return CreateCard({
            categoryId: data.categoryId,
            subCategoryId: data.subCategoryId ?? null,
            name: data.name,
            subtitle: data.subtitle ?? null,
            description: data.description ?? null,
            label,
            gallery,
            tagIds: data.tagIds ?? [],
            relatedIds: data.relatedIds ?? [],
            attributes: data.attributes ?? '',
        });
    }

    get(id: number): Promise<Card> {
        return GetCard(id);
    }

    list(filters: CardFilters = {}): Promise<CardListResult> {
        return GetCards(
            filters.skip ?? 0,
            filters.take ?? DEFAULT_TAKE,
            filters.categoryId ?? null,
            filters.subCategoryId ?? null,
            filters.authorId ?? null,
            filters.search ?? null,
            filters.tagIds ?? [],
        );
    }

    update(req: UpdateCardInput): Promise<Card> {
        return UpdateCard({
            id: req.id,
            categoryId: req.categoryId ?? null,
            subCategoryId: req.subCategoryId ?? null,
            name: req.name ?? null,
            subtitle: req.subtitle ?? null,
            description: req.description ?? null,
            label: req.label ?? null,
            gallery: req.gallery ?? [],
            galleryUrls: req.galleryUrls ?? [],
            tagIds: req.tagIds ?? [],
            relatedIds: req.relatedIds ?? [],
            attributes: req.attributes ?? '',
        });
    }

    async delete(id: number): Promise<void> {
        if (!Number.isFinite(id) || id <= 0) {
            throw new Error(`delete: invalid id (${id})`);
        }
        await DeleteCard(id);
    }
}

export const cardService = new CardService();
