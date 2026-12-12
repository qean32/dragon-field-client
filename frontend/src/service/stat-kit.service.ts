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

export class StatKitService {
    async create(data: CreateStatKitInput): Promise<StatKit> {
        return CreateStatKit(
            data.name,
            data.statIds ?? [],
        );
    }

    async update(req: UpdateStatKitInput): Promise<StatKit> {
        return UpdateStatKit(
            req.id,
            req.name ?? null,
            req.statIds ?? [],
        );
    }

    async delete(id: number): Promise<void> {
        if (!id) {
            throw new Error('delete: id is required');
        }
        await DeleteStatKit(id);
    }

    async get(id: number): Promise<StatKit> {
        return GetStatKit(id);
    }

    async list(filters: StatKitFilters = {}): Promise<StatKitListResult> {
        return GetStatKits(
            filters.skip ?? 0,
            filters.take ?? 20,
            filters.search ?? null,
        );
    }
}

export const statKitService = new StatKitService();
