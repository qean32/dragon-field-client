import React from "react";
import { useGetRequest } from "./use-get-request";
import { idType } from "@/model";

type RequestEditableFn<T> = {
    pushItem: (item: T) => void;
    updateItem: (item: T) => void;
    deleteItem: (item: T) => void;
    refetch: () => void;
};

export function useMutationRequest<T extends idType, P = void>(
    fetch_: (data: unknown) => Promise<T[]>,
    opts: {
        buildData?: (params: P) => unknown;
        params?: P;
        enabled?: boolean;
    } = {}
): [T[], boolean, boolean, RequestEditableFn<T>] {
    const {
        buildData = () => ({}) as unknown,
        params = undefined as P,
        enabled = true,
    } = opts;

    const { data, loading, error, refetch } = useGetRequest<
        unknown,
        T[],
        P
    >({
        buildData,
        params: params as P,
        enabled,
        fetch: fetch_,
    });

    const [items, setItems] = React.useState<T[]>([]);

    React.useEffect(() => {
        if (data) setItems(data);
    }, [data]);

    const pushItem = React.useCallback((item: T) => {
        setItems((prev) => [item, ...prev]);
    }, []);

    const updateItem = React.useCallback((item: T) => {
        setItems((prev) => {
            const index = prev.findIndex((x) => x.id === item.id);
            if (index === -1) return prev;
            const next = prev.slice();
            next[index] = item;
            return next;
        });
    }, []);

    const deleteItem = React.useCallback((item: T) => {
        setItems((prev) => prev.filter((x) => x.id !== item.id));
    }, []);

    const actions: RequestEditableFn<T> = React.useMemo(
        () => ({ pushItem, updateItem, deleteItem, refetch }),
        [pushItem, updateItem, deleteItem, refetch]
    );

    return [items, loading, error, actions];
}
