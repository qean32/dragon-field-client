import * as React from 'react';
import type { Stat, StatKit } from '@/model';
import { handleRequest } from '@/lib/func';
import { statKitService, statService } from '@/service';

export type StatsContextValue = {
    stats: Stat[] | null;
    setStats: React.Dispatch<React.SetStateAction<Stat[] | null>>;
    statKits: StatKit[] | null;
    setStatKits: React.Dispatch<React.SetStateAction<StatKit[] | null>>;
    refetch: () => Promise<void>;
    loading: boolean;
};

export const StatsContext = React.createContext<StatsContextValue | null>(null);

export function StatsProvider({ children }: { children: React.ReactNode }) {
    const [stats, setStats] = React.useState<Stat[] | null>(null);
    const [statKits, setStatKits] = React.useState<StatKit[] | null>(null);
    const [loading, setLoading] = React.useState(false);

    const refetch = React.useCallback(async () => {
        setLoading(true);
        try {
            await Promise.all([
                handleRequest({
                    data: null,
                    fetch: () => statService.list({ take: 1000 }),
                    callback: (data) => setStats(data.stats ?? []),
                }),
                handleRequest({
                    data: null,
                    fetch: () => statKitService.list({ take: 1000 }),
                    callback: (data) => setStatKits(data.statKits ?? []),
                }),
            ]);
        } finally {
            setLoading(false);
        }
    }, []);

    React.useEffect(() => {
        void refetch();
    }, [refetch]);

    const value = React.useMemo(
        () => ({ stats, setStats, statKits, setStatKits, refetch, loading }),
        [stats, statKits, refetch, loading],
    );

    return (
        <StatsContext.Provider value={value}>
            {children}
        </StatsContext.Provider>
    );
}

export function useStats(): StatsContextValue {
    const ctx = React.useContext(StatsContext);
    if (!ctx) throw new Error('useStats must be used within <StatsProvider>');
    return ctx;
}
