import * as React from 'react';
import type { Category } from '@/model';
import { handleRequest } from '@/lib/func';
import { categoryService } from '@/service';

export type CategoriesContextValue = {
    categories: Category[] | null;
    setCategories: React.Dispatch<React.SetStateAction<Category[] | null>>;
    refetch: () => Promise<void>;
    loading: boolean;
};

export const CategoriesContext = React.createContext<CategoriesContextValue | null>(null);

export function CategoriesProvider({ children }: { children: React.ReactNode }) {
    const [categories, setCategories] = React.useState<Category[] | null>(null);
    const [loading, setLoading] = React.useState(false);

    const refetch = React.useCallback(async () => {
        setLoading(true);
        try {
            await handleRequest({
                data: null,
                fetch: () => categoryService.list(),
                callback: (data) => setCategories(data.categories ?? []),
            });
        } finally {
            setLoading(false);
        }
    }, []);

    React.useEffect(() => {
        void refetch();
    }, [refetch]);

    const value = React.useMemo(
        () => ({ categories, setCategories, refetch, loading }),
        [categories, refetch, loading],
    );

    return (
        <CategoriesContext.Provider value={value}>
            {children}
        </CategoriesContext.Provider>
    );
}

export function useCategories(): CategoriesContextValue {
    const ctx = React.useContext(CategoriesContext);
    if (!ctx) throw new Error('useCategories must be used within <CategoriesProvider>');
    return ctx;
}
