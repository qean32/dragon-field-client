import {
    CreateStat,
    UpdateStat,
    DeleteStat,
    GetStat,
    GetStats,
} from '../../bindings/dfclient/pkg/service/statservice';
import type { StatListResult } from '../../bindings/dfclient/pkg/service/index';
import type { Stat } from '@/model';
import { BaseService, validateId } from './base.service';

export interface StatFilters {
    skip?: number;
    take?: number;
    search?: string | null;
}

export interface CreateStatInput {
    name: string;
    description?: string;
    formula: string;
}

export interface UpdateStatInput {
    id: number;
    name?: string | null;
    description?: string | null;
    formula?: string | null;
}

export class StatService extends BaseService {
    create(data: CreateStatInput): Promise<Stat> {
        return CreateStat(
            data.name,
            data.description ?? '',
            data.formula,
        );
    }

    update(req: UpdateStatInput): Promise<Stat> {
        validateId(req.id);
        return UpdateStat(
            req.id,
            req.name ?? null,
            req.description ?? null,
            req.formula ?? null,
        );
    }

    async delete(id: number): Promise<void> {
        validateId(id);
        await DeleteStat(id);
    }

    get(id: number): Promise<Stat> {
        validateId(id);
        return GetStat(id);
    }

    list(filters: StatFilters = {}): Promise<StatListResult> {
        return GetStats(
            filters.skip ?? 0,
            filters.take ?? this.defaultTake,
            filters.search ?? null,
        );
    }
}

export const statService = new StatService();
