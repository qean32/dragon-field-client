import { create } from 'zustand';
import type { Stat, StatKit } from '@/model';
import { handleRequest } from '@/lib/func';
import { statKitService, statService } from '@/service';

interface StatsState {
    stats: Stat[] | null;
    statKits: StatKit[] | null;
    loading: boolean;
    setStats: React.Dispatch<React.SetStateAction<Stat[] | null>>;
    setStatKits: React.Dispatch<React.SetStateAction<StatKit[] | null>>;
    refetch: () => Promise<void>;
}

export const useStatsStore = create<StatsState>((set) => ({
    stats: null,
    statKits: null,
    loading: false,

    setStats: (updater) =>
        set((state) => ({
            stats: typeof updater === 'function' ? updater(state.stats) : updater,
        })),

    setStatKits: (updater) =>
        set((state) => ({
            statKits: typeof updater === 'function' ? updater(state.statKits) : updater,
        })),

    refetch: async () => {
        set({ loading: true });
        try {
            await Promise.all([
                handleRequest({
                    data: null,
                    fetch: () => statService.list({ take: 1000 }),
                    callback: (data) => set({ stats: data.stats ?? [] }),
                }),
                handleRequest({
                    data: null,
                    fetch: () => statKitService.list({ take: 1000 }),
                    callback: (data) => set({ statKits: data.statKits ?? [] }),
                }),
            ]);
        } finally {
            set({ loading: false });
        }
    },
}));

export const useStats = () => useStatsStore();
