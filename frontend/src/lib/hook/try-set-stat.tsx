import { useEffect } from "react";
import { useStat } from "./use-stat";
import { handleRequest } from "../func";
import { statKitService, statService } from "@/service";

export const useTrySetStat = () => {
    const { setStats, setStatKits } = useStat();

    useEffect(() => {
        handleRequest({
            data: null as string | null,
            fetch: () => statService.list({ take: 1000 }),
            callback: (data) => {
                setStats(data.stats ?? []);
            }
        });
    }, [setStats]);

    useEffect(() => {
        handleRequest({
            data: null as string | null,
            fetch: () => statKitService.list({ take: 1000 }),
            callback: (data) => {
                setStatKits(data.statKits ?? []);
            }
        });
    }, [setStatKits]);
};
