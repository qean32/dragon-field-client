import {
    Create,
    Update,
    Delete,
    Get,
    GetList,
} from '../../bindings/dfclient/pkg/service/complitedservice';
import type { ComplitedAttributePattern } from '@/model';
import { BaseService, validateId } from './base.service';
import { ListResult } from '../../bindings/dfclient/pkg/service';

export interface ComplitedFilters {
    skip?: number;
    take?: number;
    attributePatternId?: number | null;
    search?: string | null;
}

export interface CreateComplitedInput {
    attributePatternId: number;
    attributes?: string;
}

export interface UpdateComplitedInput {
    id: number;
    attributePatternId?: number | null;
    attributes?: string | null;
}

export class ComplitedService extends BaseService {
    create(data: CreateComplitedInput): Promise<ComplitedAttributePattern> {
        validateId(data.attributePatternId);
        return Create({
            attributePatternId: data.attributePatternId,
            attributes: data.attributes ?? ''
        }
        );
    }

    update(req: UpdateComplitedInput): Promise<ComplitedAttributePattern> {
        validateId(req.id);
        return Update({
            id: req.id,
            attributePatternId: req.attributePatternId ?? null,
            attributes: req.attributes ?? null,
        }
        );
    }

    async delete(id: number): Promise<void> {
        validateId(id);
        await Delete(id);
    }

    get(id: number): Promise<ComplitedAttributePattern> {
        validateId(id);
        return Get(id);
    }

    list(filters: ComplitedFilters = {}): Promise<ListResult> {
        return GetList(
            filters.skip ?? 0,
            filters.take ?? 20,
            filters.attributePatternId ?? null,
            filters.search ?? null,
        );
    }
}

export const complitedService = new ComplitedService();
