import {
    CreateCategory,
    GetCategories,
    DeleteCategory,
    CreateSubCategory,
    DeleteSubCategory,
} from '../../bindings/dfclient/pkg/service/categoryservice';
import type { Category, SubCategory } from '../../bindings/dfclient/pkg/model/models';
import type { CategoryListResult } from '../../bindings/dfclient/pkg/service';
import { BaseService, validateId } from './base.service';

export class CategoryService extends BaseService {
    create(name: string): Promise<Category> {
        return CreateCategory(name);
    }

    list(): Promise<CategoryListResult> {
        return GetCategories();
    }

    async delete(id: number): Promise<void> {
        validateId(id);
        await DeleteCategory(id);
    }

    createSub(categoryId: number, name: string): Promise<SubCategory> {
        validateId(categoryId);
        return CreateSubCategory(categoryId, name);
    }

    async deleteSub(id: number): Promise<void> {
        validateId(id);
        await DeleteSubCategory(id);
    }
}

export const categoryService = new CategoryService();
