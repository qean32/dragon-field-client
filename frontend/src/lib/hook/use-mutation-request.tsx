import React from 'react';
import { useGetRequest } from './use-get-request';
import type { idType } from '@/model';

type ParsedError = { code: string; message: string };

export interface RequestEditableFn<ItemType> {
    pushItem: (item: ItemType) => void;
    updateItem: (item: ItemType) => void;
    deleteItem: (item: ItemType) => void;
    insertAt: (index: number, item: ItemType) => void;
    replaceAll: (items: ItemType[]) => void;
    clear: () => void;
    refetch: () => void;
}

export interface UseMutationRequestOptions<Param, Response, ItemType> {
    params?: Param;
    items: ItemType[];
    onError?: (err: ParsedError) => void;
}

const defaultIsSameId = <T extends idType>(a: T, b: T): boolean =>
    String(a.id) === String(b.id);

export interface UseMutationRequestResult<ItemType> {
    items: ItemType[];
    loading: boolean;
    error: boolean;
    actions: RequestEditableFn<ItemType>;
}

export function useMutationRequest<Param, Response extends Record<string, any>, ItemType extends idType>(
    fatchFn: (data: Param) => Promise<Response>,
    dataKey: keyof Response,
    opts: UseMutationRequestOptions<Param, Response, ItemType>,
): UseMutationRequestResult<ItemType> {
    const {
        params = undefined as Param,
        onError,
    } = opts;

    const [items, setItems] = React.useState<ItemType[]>([]);
    const { loading, error, refetch } = useGetRequest<Param, Response>({
        fetch: fatchFn,
        onSuccess: (result: Response) => {
            const raw = result[dataKey] as unknown as ItemType[] | null | undefined;
            setItems((prev) => [...prev, ...(raw ?? [])]);
        },
        params,
        errcallback: onError,
    });


    const pushItem = React.useCallback((item: ItemType) => {
        setItems((prev) => [item, ...prev]);
    }, []);

    const updateItem = React.useCallback(
        (item: ItemType) => {
            setItems((prev) => {
                const index = prev.findIndex((x) => defaultIsSameId(x, item));
                if (index === -1) return prev;
                const next = prev.slice();
                next[index] = item;
                return next;
            });
        },
        [],
    );

    const deleteItem = React.useCallback(
        (item: ItemType) => {
            setItems((prev) => prev.filter((x) => !defaultIsSameId(x, item)));
        },
        [],
    );

    const insertAt = React.useCallback((index: number, item: ItemType) => {
        setItems((prev) => {
            const next = prev.slice();
            next.splice(Math.max(0, Math.min(index, next.length)), 0, item);
            return next;
        });
    }, []);

    const replaceAll = React.useCallback((next: ItemType[]) => {
        setItems(next);
    }, []);

    const clear = React.useCallback(() => {
        setItems([]);
    }, []);

    const actions = React.useMemo<RequestEditableFn<ItemType>>(
        () => ({ pushItem, updateItem, deleteItem, insertAt, replaceAll, clear, refetch }),
        [pushItem, updateItem, deleteItem, insertAt, replaceAll, clear, refetch],
    );

    return { items, loading, error, actions };
}
