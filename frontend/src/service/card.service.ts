import {
    Create,
    Get,
    GetList,
    Update,
    Delete,
} from '../../bindings/dfclient/pkg/service/cardservice';
import type { FileUploadInput, ListResult, UpdateInput } from '../../bindings/dfclient/pkg/service/index';
import type { Card } from '../../bindings/dfclient/pkg/model/models';
import { toUploadInput } from '@/lib/func';
import { BaseService, validateId } from './base.service';
import { CardFormSchema } from '@/model';

export interface CardFilters {
    skip?: number;
    take?: number;
    categoryId?: number | null;
    subCategoryId?: number | null;
    authorId?: number | null;
    search?: string | null;
    tagIds?: number[];
}

const toUpload = async (v: Parameters<typeof toUploadInput>[0]): Promise<FileUploadInput | null> => {
    const res = await toUploadInput(v);
    return typeof res === 'string' ? null : res;
};

export class CardService extends BaseService {
    async create(data: CardFormSchema): Promise<Card> {
        const label = data.label ? await toUpload(data.label) : null;
        const gallery = data.gallery?.length
            ? (await Promise.all(data.gallery.map(toUpload))).filter(
                (v): v is FileUploadInput => v != null,
            )
            : null;

        return Create({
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
            complitedAttributePatternIds: data.complitedAttributePatternIds ?? [],
        });
    }

    get(id: number): Promise<Card> {
        validateId(id);
        return Get(id);
    }

    list(filters: CardFilters = {}): Promise<ListResult> {
        return GetList(
            filters.skip ?? 0,
            filters.take ?? 20,
            filters.categoryId ?? null,
            filters.subCategoryId ?? null,
            filters.authorId ?? null,
            filters.search ?? null,
            filters.tagIds ?? [],
        );
    }

    update(req: UpdateInput): Promise<Card> {
        validateId(req.id);
        return Update({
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
            complitedAttributePatternIds: req.complitedAttributePatternIds ?? [],
        });
    }

    async delete(id: number): Promise<void> {
        validateId(id);
        await Delete(id);
    }
}

export const cardService = new CardService();
