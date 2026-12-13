import React from "react";
import { useBoolean } from "./use-boolean";
import { paginationAttrType } from "@/model";
import { handleRequest } from "../func";

type AttrType = {
    fn: Function | any;
    param: { search: string } & paginationAttrType;
    arrayKey?: string;
};

export const useDynamicPagination = <T,>({
    fn,
    param,
    arrayKey = "data",
}: AttrType) => {
    const [page, setPage] = React.useState(0);

    const [result, setResult] = React.useState<T[]>([]);
    const [_, setTotal] = React.useState(0);

    const { boolean: end, on: onEnd, off: offEnd } = useBoolean();
    const { boolean: error, on: onError, off: offError } = useBoolean();
    const { boolean: loading, on: onLoading, off: offLoading } = useBoolean(true);

    React.useEffect(() => {
        offEnd();
        offError();
        setResult([]);
        setPage(0);
        setTotal(0);
    }, [param.search]);

    React.useEffect(() => {
        let cancelled = false;

        (async () => {
            onLoading();
            offError();

            const skip = page * param.take;

            try {
                const res = await handleRequest<
                    typeof param,
                    { data: T[]; total: number }
                >({
                    data: { ...param, skip },
                    fetch: fn,
                });

                if (cancelled) return;

                if (res && res[arrayKey]) {
                    setResult((prev) =>
                        page === 0 ? res[arrayKey] : [...prev, ...res[arrayKey]]
                    );
                    setTotal(res.total);
                    if (res.total <= skip + param.take) onEnd();
                } else {
                    onError();
                }
            } catch {
                if (!cancelled) onError();
            } finally {
                if (!cancelled) offLoading();
            }
        })();

        return () => {
            cancelled = true;
        };
    }, [page, param.search]);

    const next = React.useCallback(() => {
        if (loading || end) return;
        setPage((p) => p + 1);
    }, [loading, end]);

    return { result, next, loading, end, error };
};
