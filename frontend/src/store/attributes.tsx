import { create } from 'zustand';
import type { Attribute, AttributePattern, ComplitedAttributePattern } from '@/model';
import { handleRequest } from '@/lib/func';
import { attributePatternService } from '@/service/attributepattern.service';
import { attributeService } from '@/service/attribute.service';
import { complitedService } from '@/service';

interface AttributeState {
    attributes: Attribute[] | null;
    attributePatterns: AttributePattern[] | null;
    complitedPatterns: ComplitedAttributePattern[] | null;
    loading: boolean;
    setAttributes: React.Dispatch<React.SetStateAction<Attribute[] | null>>;
    setAttributePatterns: React.Dispatch<React.SetStateAction<AttributePattern[] | null>>;
    setComplitedPatterns: React.Dispatch<React.SetStateAction<ComplitedAttributePattern[] | null>>;
    refetch: () => Promise<void>;
}

export const useAttributeStore = create<AttributeState>((set) => ({
    attributes: null,
    attributePatterns: null,
    complitedPatterns: null,
    loading: false,

    setAttributes: (updater) =>
        set((state) => ({
            attributes: typeof updater === 'function' ? updater(state.attributes) : updater,
        })),

    setAttributePatterns: (updater) =>
        set((state) => ({
            attributePatterns: typeof updater === 'function' ? updater(state.attributePatterns) : updater,
        })),

    setComplitedPatterns: (updater) =>
        set((state) => ({
            complitedPatterns: typeof updater === 'function' ? updater(state.complitedPatterns) : updater,
        })),

    refetch: async () => {
        set({ loading: true });
        try {
            await Promise.all([
                handleRequest({
                    data: null,
                    fetch: () => attributeService.list({ take: 1000 }),
                    callback: (data) => set({ attributes: (data.data as Attribute[]) ?? [] }),
                }),
                handleRequest({
                    data: null,
                    fetch: () => attributePatternService.list({ take: 1000 }),
                    callback: (data) => set({ attributePatterns: (data.data as AttributePattern[]) ?? [] }),
                }),
                handleRequest({
                    data: null,
                    fetch: () => complitedService.list({ take: 1000 }),
                    callback: (data) => set({ complitedPatterns: (data.data as ComplitedAttributePattern[]) ?? [] }),
                }),
            ]);
        } finally {
            set({ loading: false });
        }
    },
}));

export const useAttributes = () => useAttributeStore();
