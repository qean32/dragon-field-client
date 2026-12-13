import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { User } from "@/model";
import { decodeJwt } from "@/lib/func";
import { Load } from "../../bindings/dfclient/pkg/service/tokenservice";

export type UserContextValue = {
    user: User | null;
    setUser: (u: User | null) => void;
    refetch: () => void;
    clear: () => void
};

export const UserContext = createContext<UserContextValue | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);

    const refetch = useCallback(() => {
        (async () => {
            try {
                const [access, _] = await Load()
                if (!access) { setUser(null); return }

                const payload = decodeJwt(access) as { exp?: number }
                setUser(payload as User)
            } catch {
                setUser(null)
            }
        })()
    }, []);

    const clear = () => { setUser(null) }

    useEffect(() => {
        refetch();
    }, [refetch]);

    const value = useMemo(
        () => ({ user, setUser, refetch, clear }),
        [user, refetch],
    );

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser(): UserContextValue {
    const ctx = useContext(UserContext);
    if (!ctx) throw new Error("useUser must be used within <UserProvider>");
    return ctx;
}
