import {
    Create,
    Update,
    Delete,
    Get,
    GetList,
} from '../../bindings/dfclient/pkg/service/attributeservice';
import type { Attribute } from '@/model';
import { BaseService, validateId } from './base.service';
import { ListResult } from '../../bindings/dfclient/pkg/service';

export interface AttributeFilters {
    skip?: number;
    take?: number;
    search?: string | null;
}

export interface CreateAttributeInput {
    name: string;
    formulaName: string;
    description?: string;
    formula: string;
}

export interface UpdateAttributeInput {
    id: number;
    name?: string | null;
    formulaName?: string | null;
    description?: string | null;
    formula?: string | null;
}

export class AttributeService extends BaseService {
    create(data: CreateAttributeInput): Promise<Attribute> {
        return Create(
            data.name,
            data.formulaName,
            data.description ?? '',
            data.formula,
        );
    }

    update(req: UpdateAttributeInput): Promise<Attribute> {
        validateId(req.id);
        return Update(
            req.id,
            req.name ?? null,
            req.formulaName ?? null,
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

    list(filters: AttributeFilters = {}): Promise<ListResult> {
        return GetList(
            filters.skip ?? 0,
            filters.take ?? 20,
            filters.search ?? null,
        );
    }
}

export const attributeService = new AttributeService();
