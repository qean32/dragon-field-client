import { create } from 'zustand';
import type { Attribute, AttributePattern } from '@/model';
import { handleRequest } from '@/lib/func';
import { attributePatternService } from '@/service/attributepattern.service';
import { attributeService } from '@/service/attribute.service';

interface AttributeState {
    attributes: Attribute[] | null;
    attributePatterns: AttributePattern[] | null;
    loading: boolean;
    setAttributes: React.Dispatch<React.SetStateAction<Attribute[] | null>>;
    setAttributePatterns: React.Dispatch<React.SetStateAction<AttributePattern[] | null>>;
    refetch: () => Promise<void>;
}

export const useAttributeStore = create<AttributeState>((set) => ({
    attributes: null,
    attributePatterns: null,
    loading: false,

    setAttributes: (updater) =>
        set((state) => ({
            attributes: typeof updater === 'function' ? updater(state.attributes) : updater,
        })),

    setAttributePatterns: (updater) =>
        set((state) => ({
            attributePatterns: typeof updater === 'function' ? updater(state.attributePatterns) : updater,
        })),

    refetch: async () => {
        set({ loading: true });
        try {
            await Promise.all([
                handleRequest({
                    data: null,
                    fetch: () => attributeService.list({ take: 1000 }),
                    callback: (data) => set({ attributes: (data.patterns as Attribute[]) ?? [] }),
                }),
                handleRequest({
                    data: null,
                    fetch: () => attributePatternService.list({ take: 1000 }),
                    callback: (data) => set({ attributePatterns: (data.patterns as AttributePattern[]) ?? [] }),
                }),
            ]);
        } finally {
            set({ loading: false });
        }
    },
}));

export const useAttributes = () => useAttributeStore();
