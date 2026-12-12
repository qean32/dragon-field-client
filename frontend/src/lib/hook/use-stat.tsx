import { StatContext } from "@/store";
import { useContext } from "react";

export const useStat = () => {
    const ctx = useContext(StatContext);
    if (!ctx) {
        throw new Error("useStat must be used within <StatProvider>");
    }
    return ctx;
};
