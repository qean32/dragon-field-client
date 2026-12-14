import * as React from 'react';
import type { Tag } from '@/model';
import { handleRequest } from '@/lib/func';
import { tagService } from '@/service';

export type TagsContextValue = {
    tags: Tag[] | null;
    setTags: React.Dispatch<React.SetStateAction<Tag[] | null>>;
    refetch: () => Promise<void>;
    loading: boolean;
};

export const TagsContext = React.createContext<TagsContextValue | null>(null);

export function TagsProvider({ children }: { children: React.ReactNode }) {
    const [tags, setTags] = React.useState<Tag[] | null>(null);
    const [loading, setLoading] = React.useState(false);

    const refetch = React.useCallback(async () => {
        setLoading(true);
        try {
            await handleRequest({
                data: null,
                fetch: () => tagService.list(),
                callback: (data) => setTags(data.tags ?? []),
            });
        } finally {
            setLoading(false);
        }
    }, []);

    React.useEffect(() => {
        void refetch();
    }, [refetch]);

    const value = React.useMemo(
        () => ({ tags, setTags, refetch, loading }),
        [tags, refetch, loading],
    );

    return (
        <TagsContext.Provider value={value}>
            {children}
        </TagsContext.Provider>
    );
}

export function useTags(): TagsContextValue {
    const ctx = React.useContext(TagsContext);
    if (!ctx) throw new Error('useTags must be used within <TagsProvider>');
    return ctx;
}
