import React from 'react';
import { handleRequest } from '../func';

export type BaseParam = {
    take?: number;
    skip?: number;
};

export type FilterParam = {
    take: number;
    search: string;
    categoryId?: number | null;
    subCategoryId?: number | null;
    tagIds?: number[] | null;
};

type UseDynamicPaginationOptions<
    T,
    P extends BaseParam,
    R extends object,
> = {
    fn: (data: P & { skip: number; take: number }) => Promise<R>;
    param: P & { take: number };
    arrayKey: keyof R;
    resetKey?: string | number;
    initialLoading?: boolean;
    onSuccess?: (data: T[], total: number) => void;
    onError?: (err: unknown) => void;
};

export const useDynamicPagination = <
    T,
    P extends BaseParam,
    R extends object = Record<string, unknown>,
>({
    fn,
    param,
    arrayKey,
    resetKey,
    initialLoading = true,
    onSuccess,
    onError,
}: UseDynamicPaginationOptions<T, P, R>) => {
    const [page, setPage] = React.useState(0);
    const [result, setResult] = React.useState<T[]>([]);
    const [total, setTotal] = React.useState(0);
    const [end, setEnd] = React.useState(false);
    const [error, setError] = React.useState(false);
    const [loading, setLoading] = React.useState(initialLoading);

    const inFlightRef = React.useRef(false);
    const fnRef = React.useRef(fn);
    const onSuccessRef = React.useRef(onSuccess);
    const onErrorRef = React.useRef(onError);
    React.useEffect(() => {
        fnRef.current = fn;
        onSuccessRef.current = onSuccess;
        onErrorRef.current = onError;
    });

    const derivedResetKey = React.useMemo(() => {
        const { take: _t, skip: _s, ...rest } = param;
        try {
            return JSON.stringify(rest);
        } catch {
            return String(rest);
        }
    }, [param]);

    const effectiveResetKey = resetKey ?? derivedResetKey;

    React.useEffect(() => {
        setPage(0);
        setResult([]);
        setTotal(0);
        setEnd(false);
        setError(false);
        setLoading(initialLoading);
    }, [effectiveResetKey, param.take]);

    // Запрос
    React.useEffect(() => {
        let cancelled = false;
        inFlightRef.current = true;
        setLoading(true);
        setError(false);

        const take = param.take ?? 20;
        const skip = page * take;

        (async () => {
            try {
                const res = await handleRequest<
                    P & { skip: number; take: number },
                    R
                >({
                    data: { ...param, skip, take },
                    fetch: fnRef.current as any,
                });

                if (cancelled || !res) return;

                const items = res[arrayKey];
                if (!Array.isArray(items)) {
                    setError(true);
                    onErrorRef.current?.(new Error(`Missing array at key "${String(arrayKey)}"`));
                    return;
                }

                const totalFromRes = (typeof (res as Record<string, unknown>).total === 'number' ? (res as Record<string, unknown>).total : 0) as number;
                setTotal(totalFromRes);
                setResult((prev) => (page === 0 ? items : [...prev, ...items]));
                onSuccessRef.current?.(items, totalFromRes);

                if (totalFromRes <= skip + take) setEnd(true);
            } catch (err) {
                if (!cancelled) {
                    setError(true);
                    onErrorRef.current?.(err);
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                    inFlightRef.current = false;
                }
            }
        })();

        return () => {
            cancelled = true;
            inFlightRef.current = false;
        };
    }, [page, effectiveResetKey, param.take, arrayKey]);

    const next = React.useCallback(() => {
        if (inFlightRef.current || end) return;
        setPage((p) => p + 1);
    }, [end]);

    const reset = React.useCallback(() => {
        setPage(0);
        setResult([]);
        setTotal(0);
        setEnd(false);
        setError(false);
    }, []);

    return {
        result,
        total,
        next,
        reset,
        loading,
        end,
        error,
    };
};
