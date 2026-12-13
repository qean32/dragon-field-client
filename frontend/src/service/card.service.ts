import {
    CreateCard,
    GetCard,
    GetCards,
    UpdateCard,
    DeleteCard,
} from "../../bindings/dfclient/pkg/service/cardservice";
import {
    CardListResult,
    UpdateCardInput,
} from "../../bindings/dfclient/pkg/service/index";
import type { Card } from "../../bindings/dfclient/pkg/model/models";
import { cardFormSchema } from "@/model";
import { toUploadInput } from "@/lib/func";

export interface CardFilters {
    skip?: number;
    take?: number;
    categoryId?: number | null;
    subCategoryId?: number | null;
    authorId?: number | null;
    search?: string | null;
    tagIds?: number[];
}

export class CardService {
    async create(data: cardFormSchema): Promise<Card> {
        const label = data.label ? await toUploadInput(data.label) : null;
        const gallery = data.gallery
            ? await Promise.all(data.gallery.map(toUploadInput))
            : null;

        return CreateCard({
            categoryId: data.categoryId,
            subCategoryId: data.subCategoryId,
            name: data.name,
            subtitle: data.subtitle,
            description: data.description,
            label,
            gallery,
            tagIds: data.tagIds ?? [],
            relatedIds: data.relatedIds ?? [],
            attributes: data.attributes ?? "",
        });
    }

    async get(id: number): Promise<Card> {
        return GetCard(id);
    }

    async list(filters: CardFilters = {}): Promise<CardListResult> {
        return GetCards(
            filters.skip ?? 0,
            filters.take ?? 20,
            filters.categoryId ?? null,
            filters.subCategoryId ?? null,
            filters.authorId ?? null,
            filters.search ?? null,
            filters.tagIds ?? [],
        );
    }

    async update(req: UpdateCardInput): Promise<Card> {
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
            attributes: req.attributes ?? "",
        });
    }

    async delete(id: number): Promise<void> {
        if (!id) {
            throw new Error("delete: id is required");
        }
        await DeleteCard(id);
    }
}

export const cardService = new CardService();
