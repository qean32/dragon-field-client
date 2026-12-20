import {
    Create,
    Update,
    Delete,
    Get,
    GetList,
} from '../../bindings/dfclient/pkg/service/attributeservice';
import type { AttributePatternListResult } from '../../bindings/dfclient/pkg/service/index';
import type { Attribute } from '@/model';
import { BaseService, validateId } from './base.service';

export interface AttributeFilters {
    skip?: number;
    take?: number;
    search?: string | null;
}

export interface CreateAttributeInput {
    name: string;
    description?: string;
    formula: string;
}

export interface UpdateAttributeInput {
    id: number;
    name?: string | null;
    description?: string | null;
    formula?: string | null;
}

export class AttributeService extends BaseService {
    create(data: CreateAttributeInput): Promise<Attribute> {
        return Create(
            data.name,
            data.description ?? '',
            data.formula,
        );
    }

    update(req: UpdateAttributeInput): Promise<Attribute> {
        validateId(req.id);
        return Update(
            req.id,
            req.name ?? null,
            req.description ?? null,
            req.formula ?? null,
        );
    }

    async delete(id: number): Promise<void> {
        validateId(id);
        await Delete(id);
    }

    get(id: number): Promise<Attribute> {
        validateId(id);
        return Get(id);
    }

    list(filters: AttributeFilters = {}): Promise<AttributePatternListResult> {
        return GetList(
            filters.skip ?? 0,
            filters.take ?? 20,
            filters.search ?? null,
        );
    }
}

export const attributeService = new AttributeService();
