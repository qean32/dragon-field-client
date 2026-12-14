import * as React from 'react';
import type { User } from '@/model';
import { decodeJwt } from '@/lib/func';
import { userService } from '@/service';
import { Load } from '../../bindings/dfclient/pkg/service/tokenservice';

export type UserContextValue = {
    user: User | null;
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
    refetch: () => Promise<void>;
    clear: () => void;
    loading: boolean;
};

export const UserContext = React.createContext<UserContextValue | null>(null);

interface JwtPayload {
    sub?: string | number;
    exp?: number;
    id?: number;
    name?: string;
    email?: string;
    role?: string;
}

export function UserProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = React.useState<User | null>(null);
    const [loading, setLoading] = React.useState(true);

    const refetch = React.useCallback(async () => {
        setLoading(true);
        try {
            const [access] = await Load();
            if (!access) {
                setUser(null);
                return;
            }

            const payload = decodeJwt(access) as JwtPayload | null;
            if (!payload) {
                setUser(null);
                return;
            }

            if (payload.id != null) {
                setUser(payload as unknown as User);
                return;
            }

            const userId = Number(payload.sub);
            if (!Number.isFinite(userId)) {
                setUser(null);
                return;
            }

            const fetched = await userService.get(userId);
            setUser(fetched);
        } catch {
            setUser(null);
        } finally {
            setLoading(false);
        }
    }, []);

    const clear = React.useCallback(() => setUser(null), []);

    React.useEffect(() => {
        void refetch();
    }, [refetch]);

    const value = React.useMemo(
        () => ({ user, setUser, refetch, clear, loading }),
        [user, refetch, clear, loading],
    );

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser(): UserContextValue {
    const ctx = React.useContext(UserContext);
    if (!ctx) throw new Error('useUser must be used within <UserProvider>');
    return ctx;
}
