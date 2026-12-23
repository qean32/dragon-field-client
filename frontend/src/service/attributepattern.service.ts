import {
    Create,
    Update,
    Delete,
    Get,
    GetList,
} from '../../bindings/dfclient/pkg/service/attributepatternservice';
import type { AttributePattern } from '@/model';
import { BaseService, validateId } from './base.service';
import { ListResult } from '../../bindings/dfclient/pkg/service';

export interface AttributePatternFilters {
    skip?: number;
    take?: number;
    search?: string | null;
}

export interface CreateAttributePatternInput {
    name: string;
    attributeIds?: number[];
}

export interface UpdateAttributePatternInput {
    id: number;
    name?: string | null;
    attributeIds?: number[];
}

export class AttributePatternService extends BaseService {
    create(data: CreateAttributePatternInput): Promise<AttributePattern> {
        return Create(data.name, data.attributeIds ?? []);
    }

    update(req: UpdateAttributePatternInput): Promise<AttributePattern> {
        validateId(req.id);
        return Update(
            req.id,
            req.name ?? null,
            req.attributeIds ?? [],
        );
    }

    async delete(id: number): Promise<void> {
        validateId(id);
        await Delete(id);
    }

    get(id: number): Promise<AttributePattern> {
        validateId(id);
        return Get(id);
    }

    list(filters: AttributePatternFilters = {}): Promise<ListResult> {
        return GetList(
            filters.skip ?? 0,
            filters.take ?? 20,
            filters.search ?? null,
        );
    }
}

export const attributePatternService = new AttributePatternService();
