import {
    CreateCategory,
    GetCategories,
    DeleteCategory,
    CreateSubCategory,
    DeleteSubCategory,
} from '../../bindings/dfclient/pkg/service/categoryservice';
import type { Category, SubCategory } from '../../bindings/dfclient/pkg/model/models';
import type { CategoryListResult } from '../../bindings/dfclient/pkg/service';

export class CategoryService {
    create(name: string): Promise<Category> {
        return CreateCategory(name);
    }

    list(): Promise<CategoryListResult> {
        return GetCategories();
    }

    async delete(id: number): Promise<void> {
        if (!Number.isFinite(id) || id <= 0) {
            throw new Error(`delete: invalid id (${id})`);
        }
        await DeleteCategory(id);
    }

    createSub(categoryId: number, name: string): Promise<SubCategory> {
        return CreateSubCategory(categoryId, name);
    }

    async deleteSub(id: number): Promise<void> {
        if (!Number.isFinite(id) || id <= 0) {
            throw new Error(`deleteSub: invalid id (${id})`);
        }
        await DeleteSubCategory(id);
    }
}

export const categoryService = new CategoryService();
