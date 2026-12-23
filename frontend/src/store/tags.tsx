import { create } from 'zustand';
import type { Tag } from '@/model';
import { handleRequest } from '@/lib/func';
import { tagService } from '@/service';

interface TagsState {
    tags: Tag[] | null;
    loading: boolean;
    SelectTags: React.Dispatch<React.SetStateAction<Tag[] | null>>;
    refetch: () => Promise<void>;
}

export const useTagsStore = create<TagsState>((set) => ({
    tags: null,
    loading: false,

    SelectTags: (updater) =>
        set((state) => ({
            tags: typeof updater === 'function' ? updater(state.tags) : updater,
        })),

    refetch: async () => {
        set({ loading: true });
        try {
            console.log("zxc")
            await handleRequest({
                data: null,
                fetch: () => tagService.list(),
                callback: (data) => set({ tags: data.data ?? [] }),
            });
        } finally {
            set({ loading: false });
        }
    },
}));

export const useTags = () => useTagsStore();
