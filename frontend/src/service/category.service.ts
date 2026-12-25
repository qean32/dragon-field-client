import {
    Create,
    Update,
    Get,
    GetList,
    Delete,
    CreateSub,
    UpdateSub,
    GetSub,
    DeleteSub,
} from '../../bindings/dfforge/pkg/service/categoryservice';
import type { Category, SubCategory } from '../../bindings/dfforge/pkg/model/models';
import type { ListResult } from '../../bindings/dfforge/pkg/service';
import { BaseService, validateId } from './base.service';

export class CategoryService extends BaseService {
    create(name: string): Promise<Category> {
        return Create(name);
    }

    update(id: number, name: string, attributePatternId?: number | null): Promise<Category> {
        validateId(id);
        return Update(id, name, attributePatternId ?? null);
    }

    get(id: number): Promise<Category> {
        validateId(id);
        return Get(id);
    }

    list(): Promise<ListResult> {
        return GetList();
    }

    async delete(id: number): Promise<void> {
        validateId(id);
        await Delete(id);
    }

    createSub(categoryId: number, name: string): Promise<SubCategory> {
        validateId(categoryId);
        return CreateSub(categoryId, name);
    }

    updateSub(id: number, name: string): Promise<SubCategory> {
        validateId(id);
        return UpdateSub(id, name);
    }

    getSub(id: number): Promise<SubCategory> {
        validateId(id);
        return GetSub(id);
    }

    async deleteSub(id: number): Promise<void> {
        validateId(id);
        await DeleteSub(id);
    }
}

export const categoryService = new CategoryService();
