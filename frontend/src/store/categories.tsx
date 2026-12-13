import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Category } from "@/model";
import { handleRequest } from "@/lib/func";
import { categoryService } from "@/service";

export type CategoriesContextValue = {
    categories: Category[] | null;
    setCategories: (u: Category[] | null) => void;
    refetch: () => void;
};

export const CategoriesContext = createContext<CategoriesContextValue | null>(null);

export function CategoriesProvider({ children }: { children: ReactNode }) {
    const [categories, setCategories] = useState<Category[] | null>(null);

    const refetch = useCallback(() => {
        handleRequest({
            data: null,
            fetch: categoryService.list,
            callback: (data) => setCategories(data.categories),
        });
    }, []);

    useEffect(() => {
        refetch();
    }, [refetch]);

    const value = useMemo(
        () => ({ categories, setCategories, refetch }),
        [categories, refetch],
    );

    return (
        <CategoriesContext.Provider value={value}>
            {children}
        </CategoriesContext.Provider>
    );
}

export function useCategories(): CategoriesContextValue {
    const ctx = useContext(CategoriesContext);
    if (!ctx) throw new Error("useCategories must be used within <CategoriesProvider>");
    return ctx;
}
