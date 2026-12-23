import {
    Create,
    GetList,
    Delete,
    CreateSub,
    DeleteSub,
} from '../../bindings/dfclient/pkg/service/categoryservice';
import type { Category, SubCategory } from '../../bindings/dfclient/pkg/model/models';
import type { ListResult } from '../../bindings/dfclient/pkg/service';
import { BaseService, validateId } from './base.service';

export class CategoryService extends BaseService {
    create(name: string): Promise<Category> {
        return Create(name);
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

    async deleteSub(id: number): Promise<void> {
        validateId(id);
        await DeleteSub(id);
    }
}

export const categoryService = new CategoryService();
