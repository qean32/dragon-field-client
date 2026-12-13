import React from "react";
import { useBoolean } from "./use-boolean";
import { handleRequest } from "../func";

export type FilterParam = {
    search: string;
    take: number;
    skip: number;
    categoryId?: number | null;
    subCategoryId?: number | null;
    tagIds?: number[] | null;
};

type AttrType = {
    fn: Function | any;
    param: FilterParam;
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

    // Ключевые поля фильтра: при изменении любого из них сбрасываем пагинацию и перезапрашиваем
    const filterDeps = [
        param.search,
        param.categoryId,
        param.subCategoryId,
        param.tagIds ? param.tagIds.join(",") : "",
    ];

    React.useEffect(() => {
        offEnd();
        offError();
        setResult([]);
        setPage(0);
        setTotal(0);
    }, [...filterDeps]);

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
    }, [page, ...filterDeps, param.take]);

    const next = React.useCallback(() => {
        if (loading || end) return;
        setPage((p) => p + 1);
    }, [loading, end]);

    return { result, next, loading, end, error };
};
