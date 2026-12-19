import { create } from 'zustand';
import type { Category } from '@/model';
import { handleRequest } from '@/lib/func';
import { categoryService } from '@/service';

interface CategoriesState {
    categories: Category[] | null;
    loading: boolean;
    setCategories: React.Dispatch<React.SetStateAction<Category[] | null>>;
    refetch: () => Promise<void>;
}

export const useCategoriesStore = create<CategoriesState>((set) => ({
    categories: null,
    loading: false,

    setCategories: (updater) =>
        set((state) => ({
            categories:
                typeof updater === 'function' ? updater(state.categories) : updater,
        })),

    refetch: async () => {
        set({ loading: true });
        try {
            await handleRequest({
                data: null,
                fetch: () => categoryService.list(),
                callback: (data) => set({ categories: data.categories ?? [] }),
            });
        } finally {
            set({ loading: false });
        }
    },
}));

export const useCategories = () => useCategoriesStore();
