import { create } from 'zustand';
import type { User } from '@/model';
import { decodeJwt } from '@/lib/func';
import { userService } from '@/service';
import { Load } from '../../bindings/dfclient/pkg/service/tokenservice';

interface JwtPayload {
    sub?: string | number;
    exp?: number;
    id?: number;
    name?: string;
    email?: string;
    role?: string;
}

interface UserState {
    user: User | null;
    loading: boolean;
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
    refetch: () => Promise<void>;
    clear: () => void;
}

export const useUserStore = create<UserState>((set) => ({
    user: null,
    loading: true,

    setUser: (updater) =>
        set((state) => ({
            user: typeof updater === 'function' ? updater(state.user) : updater,
        })),

    refetch: async () => {
        set({ loading: true });
        try {
            const [access] = await Load();
            if (!access) {
                set({ user: null });
                return;
            }

            const payload = decodeJwt(access) as JwtPayload | null;
            if (!payload) {
                set({ user: null });
                return;
            }

            if (payload.id != null) {
                set({ user: payload as unknown as User });
                return;
            }

            const userId = Number(payload.sub);
            if (!Number.isFinite(userId)) {
                set({ user: null });
                return;
            }

            const fetched = await userService.get(userId);
            set({ user: fetched });
        } catch {
            set({ user: null });
        } finally {
            set({ loading: false });
        }
    },

    clear: () => set({ user: null }),
}));

export const useUser = () => useUserStore();
