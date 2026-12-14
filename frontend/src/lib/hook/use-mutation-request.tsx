import React from 'react';
import { useGetRequest } from './use-get-request';
import type { idType } from '@/model';

type ParsedError = { code: string; message: string };

export interface RequestEditableFn<T> {
    pushItem: (item: T) => void;
    updateItem: (item: T) => void;
    deleteItem: (item: T) => void;
    insertAt: (index: number, item: T) => void;
    replaceAll: (items: T[]) => void;
    clear: () => void;
    refetch: () => void;
}

export interface UseMutationRequestOptions<T, P = void> {
    buildData?: (params: P) => unknown;
    params?: P;
    enabled?: boolean;
    depsKey?: string | number;
    onSuccess?: (data: T[]) => void;
    onError?: (err: ParsedError) => void;
    mergeStrategy?: 'replace' | 'prepend' | 'keep-local';
    isSameId?: (a: T, b: T) => boolean;
}

export interface UseMutationRequestResult<T> {
    items: T[];
    loading: boolean;
    error: ParsedError | null;
    actions: RequestEditableFn<T>;
}

const defaultIsSameId = <T extends idType>(a: T, b: T): boolean =>
    String(a.id) === String(b.id);

export function useMutationRequest<T extends idType, P = void>(
    fetch_: (data: unknown) => Promise<T[]>,
    opts: UseMutationRequestOptions<T, P> = {},
): UseMutationRequestResult<T> {
    const {
        buildData = () => ({}) as unknown,
        params = undefined as P,
        enabled = true,
        depsKey,
        onSuccess,
        onError,
        mergeStrategy = 'replace',
        isSameId = defaultIsSameId,
    } = opts;

    const { data, loading, error, refetch } = useGetRequest<unknown, T[], P>({
        buildData,
        params,
        enabled,
        depsKey,
        fetch: fetch_,
        onSuccess,
        onError,
    });

    const [items, setItems] = React.useState<T[]>([]);

    const lastDataRef = React.useRef<T[] | null>(null);
    React.useEffect(() => {
        if (!data || data === lastDataRef.current) return;
        lastDataRef.current = data;

        setItems((prev) => {
            if (mergeStrategy === 'replace') return data;
            if (mergeStrategy === 'prepend') {
                const ids = new Set(data.map((x) => String(x.id)));
                const fresh = prev.filter((x) => !ids.has(String(x.id)));
                return [...data, ...fresh];
            }
            const prevIds = new Set(prev.map((x) => String(x.id)));
            const incoming = data.filter((x) => !prevIds.has(String(x.id)));
            return [...prev, ...incoming];
        });
    }, [data, mergeStrategy]);

    const pushItem = React.useCallback((item: T) => {
        setItems((prev) => [item, ...prev]);
    }, []);

    const updateItem = React.useCallback(
        (item: T) => {
            setItems((prev) => {
                const index = prev.findIndex((x) => isSameId(x, item));
                if (index === -1) return prev;
                const next = prev.slice();
                next[index] = item;
                return next;
            });
        },
        [isSameId],
    );

    const deleteItem = React.useCallback(
        (item: T) => {
            setItems((prev) => prev.filter((x) => !isSameId(x, item)));
        },
        [isSameId],
    );

    const insertAt = React.useCallback((index: number, item: T) => {
        setItems((prev) => {
            const next = prev.slice();
            next.splice(Math.max(0, Math.min(index, next.length)), 0, item);
            return next;
        });
    }, []);

    const replaceAll = React.useCallback((next: T[]) => {
        setItems(next);
    }, []);

    const clear = React.useCallback(() => {
        setItems([]);
    }, []);

    const actions = React.useMemo<RequestEditableFn<T>>(
        () => ({ pushItem, updateItem, deleteItem, insertAt, replaceAll, clear, refetch }),
        [pushItem, updateItem, deleteItem, insertAt, replaceAll, clear, refetch],
    );

    return { items, loading, error, actions };
}
