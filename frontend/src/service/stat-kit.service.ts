import {
    CreateStatKit,
    UpdateStatKit,
    DeleteStatKit,
    GetStatKit,
    GetStatKits,
} from '../../bindings/dfclient/pkg/service/statkitservice';
import type { StatKitListResult } from '../../bindings/dfclient/pkg/service/index';
import type { StatKit } from '@/model';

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

const DEFAULT_TAKE = 20;

export class StatKitService {
    create(data: CreateStatKitInput): Promise<StatKit> {
        return CreateStatKit(data.name, data.statIds ?? []);
    }

    update(req: UpdateStatKitInput): Promise<StatKit> {
        return UpdateStatKit(
            req.id,
            req.name ?? null,
            req.statIds ?? [],
        );
    }

    async delete(id: number): Promise<void> {
        if (!Number.isFinite(id) || id <= 0) {
            throw new Error(`delete: invalid id (${id})`);
        }
        await DeleteStatKit(id);
    }

    get(id: number): Promise<StatKit> {
        return GetStatKit(id);
    }

    list(filters: StatKitFilters = {}): Promise<StatKitListResult> {
        return GetStatKits(
            filters.skip ?? 0,
            filters.take ?? DEFAULT_TAKE,
            filters.search ?? null,
        );
    }
}

export const statKitService = new StatKitService();
