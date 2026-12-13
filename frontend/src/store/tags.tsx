import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Tag } from "@/model";
import { handleRequest } from "@/lib/func";
import { tagService } from "@/service";

export type TagsContextValue = {
    tags: Tag[] | null;
    setTags: (u: Tag[] | null) => void;
    refetch: () => void;
};

export const TagsContext = createContext<TagsContextValue | null>(null);

export function TagsProvider({ children }: { children: ReactNode }) {
    const [tags, setTags] = useState<Tag[] | null>(null);

    const refetch = useCallback(() => {
        handleRequest({
            data: null,
            fetch: tagService.list,
            callback: (data) => setTags(data.tags),
        });
    }, []);

    useEffect(() => {
        refetch();
    }, [refetch]);

    const value = useMemo(
        () => ({ tags, setTags, refetch }),
        [tags, refetch],
    );

    return (
        <TagsContext.Provider value={value}>
            {children}
        </TagsContext.Provider>
    );
}

export function useTags(): TagsContextValue {
    const ctx = useContext(TagsContext);
    if (!ctx) throw new Error("useTags must be used within <TagsProvider>");
    return ctx;
}
