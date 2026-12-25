import {
    Create,
    Update,
    Delete,
    Get,
    GetList,
} from '../../bindings/dfforge/pkg/service/complitedservice';
import type { ComplitedAttributePattern } from '@/model';
import { BaseService, validateId } from './base.service';
import { ListResult } from '../../bindings/dfforge/pkg/service';

export interface ComplitedFilters {
    skip?: number;
    take?: number;
    AttributePatternId?: number | null;
    search?: string | null;
}

export interface CreateComplitedInput {
    AttributePatternId: number;
    attributes?: string;
}

export interface UpdateComplitedInput {
    id: number;
    AttributePatternId?: number | null;
    attributes?: string | null;
}

export class ComplitedService extends BaseService {
    create(data: CreateComplitedInput): Promise<ComplitedAttributePattern> {
        validateId(data.AttributePatternId);
        return Create({
            AttributePatternId: data.AttributePatternId,
            attributes: data.attributes ?? ''
        });
    }

    update(req: UpdateComplitedInput): Promise<ComplitedAttributePattern> {
        validateId(req.id);
        return Update({
            id: req.id,
            AttributePatternId: req.AttributePatternId ?? null,
            attributes: req.attributes ?? null,
        });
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
            filters.AttributePatternId ?? null,
            filters.search ?? null,
        );
    }
}

export const complitedService = new ComplitedService();
