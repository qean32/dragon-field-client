import {
    CreateStatKit,
    UpdateStatKit,
    DeleteStatKit,
    GetStatKit,
    GetStatKits,
} from '../../bindings/dfclient/pkg/service/statkitservice';
import type { StatKitListResult } from '../../bindings/dfclient/pkg/service/index';
import type { StatKit } from '@/model';
import { BaseService, validateId } from './base.service';

export interface StatKitFilters {
    skip?: number;
    take?: number;
    search?: string | null;
}

export interface CreateStatKitInput {
    name: string;
    statIds?: number[];
}

export interface UpdateStatKitInput {
    id: number;
    name?: string | null;
    statIds?: number[];
}

export class StatKitService extends BaseService {
    create(data: CreateStatKitInput): Promise<StatKit> {
        return CreateStatKit(data.name, data.statIds ?? []);
    }

    update(req: UpdateStatKitInput): Promise<StatKit> {
        validateId(req.id);
        return UpdateStatKit(
            req.id,
            req.name ?? null,
            req.statIds ?? [],
        );
    }

    async delete(id: number): Promise<void> {
        validateId(id);
        await DeleteStatKit(id);
    }

    get(id: number): Promise<StatKit> {
        validateId(id);
        return GetStatKit(id);
    }

    list(filters: StatKitFilters = {}): Promise<StatKitListResult> {
        return GetStatKits(
            filters.skip ?? 0,
            filters.take ?? this.defaultTake,
            filters.search ?? null,
        );
    }
}

export const statKitService = new StatKitService();
