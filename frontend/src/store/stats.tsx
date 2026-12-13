import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Stat, StatKit } from "@/model";
import { handleRequest } from "@/lib/func";
import { statKitService, statService } from "@/service";

export type StatsContextValue = {
    stats: Stat[] | null;
    setStats: (s: Stat[] | null) => void;

    statKits: StatKit[] | null;
    setStatKits: (k: StatKit[] | null) => void;

    refetch: () => void;
};

export const StatsContext = createContext<StatsContextValue | null>(null);

export function StatsProvider({ children }: { children: ReactNode }) {
    const [stats, setStats] = useState<Stat[] | null>(null);
    const [statKits, setStatKits] = useState<StatKit[] | null>(null);

    const refetch = useCallback(() => {
        handleRequest({
            data: null as string | null,
            fetch: () => statService.list({ take: 1000 }),
            callback: (data) => {
                setStats(data.stats ?? []);
            }
        });

        handleRequest({
            data: null as string | null,
            fetch: () => statKitService.list({ take: 1000 }),
            callback: (data) => {
                setStatKits(data.statKits ?? []);
            }
        });
    }, []);

    useEffect(() => {
        refetch();
    }, [refetch]);

    const value = useMemo(
        () => ({ stats, setStats, statKits, setStatKits, refetch }),
        [stats, statKits, refetch],
    );

    return (
        <StatsContext.Provider value={value}>
            {children}
        </StatsContext.Provider>
    );
}

export function useStats(): StatsContextValue {
    const ctx = useContext(StatsContext);
    if (!ctx) throw new Error("useStats must be used within <StatsProvider>");
    return ctx;
}
