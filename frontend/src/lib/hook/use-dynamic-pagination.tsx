import React from "react";
import { useBoolean } from "./use-boolean";
import { handleRequest } from "../func";

export type BaseParam = {
    take?: number;
    skip?: number;
};

type AttrType<
    T,
    Param extends BaseParam,
    Response extends object,
    ArrayKey extends keyof Response,
    TotalKey extends keyof Response,
> = {
    fn: (data: Param & { skip: number; take: number }) => Promise<Response>;
    param: Param;
    arrayKey: ArrayKey;
    totalKey: TotalKey;
};

export const useDynamicPagination = <
    T,
    Param extends BaseParam,
    Response extends object,
    ArrayKey extends keyof Response,
    TotalKey extends keyof Response,
>({
    fn,
    arrayKey,
    totalKey,
    param,
}: AttrType<T, Param, Response, ArrayKey, TotalKey>) => {
    const [page, setPage] = React.useState(0);

    const [result, setResult] = React.useState<T[]>([]);
    const [_, setTotal] = React.useState(0);

    const { boolean: end, on: onEnd, off: offEnd } = useBoolean();
    const { boolean: error, on: onError, off: offError } = useBoolean();
    const { boolean: loading, on: onLoading, off: offLoading } = useBoolean(true);

    const derivedResetKey = React.useMemo(() => {
        const { take: _t, skip: _s, ...rest } = param;
        try {
            return JSON.stringify(rest);
        } catch {
            return String(rest);
        }
    }, [param]);

    React.useEffect(() => {
        offEnd();
        offError();
        setResult([]);
        setPage(0);
        setTotal(0);
    }, [derivedResetKey]);

    React.useEffect(() => {
        onLoading();
        offError();

        const take = param.take ?? 20;
        const skip = page * take;

        (async () => {
            try {
                const res = await handleRequest<
                    Param & { skip: number; take: number },
                    Response
                >({
                    data: { ...param, skip, take },
                    fetch: fn,
                });

                if (!res) return;

                const items = res[arrayKey] as unknown as T[];
                const totalValue = res[totalKey] as unknown as number;

                if (!Array.isArray(items)) {
                    onError();
                    return;
                }

                setTotal(totalValue);
                setResult((prev) => (page === 0 ? items : [...prev, ...items]));

                if (totalValue <= skip + take) onEnd();
            } catch (err) {
                onError();
            } finally {
                offLoading();
            }
        })();
    }, [page, derivedResetKey, param.take, arrayKey, totalKey]);

    const next = React.useCallback(() => {
        if (loading || end) return;
        setPage(prev => prev + 1);
    }, [end, loading]);

    return { result, next, loading, end, error };
};
