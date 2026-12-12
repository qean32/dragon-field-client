import React from "react";
import { useBoolean } from "./use-boolean";
import { paginationAttrType } from "@/model";
import { handleRequest } from "../func";

type AttrType = {
    fn: Function | any,
    param: {
        search: string
    } & paginationAttrType
    arrayKey?: string
};

export const useDynamicPagination = <T,>({
    fn,
    param,
    arrayKey = "data"
}: AttrType) => {
    const { boolean: _next, swap: next } = useBoolean()
    const [skip, setSkip] = React.useState<number>(param.skip)
    const [result, setResult] = React.useState<T[]>([])

    const { boolean: end, on: onEnd, off: offEnd } = useBoolean()
    const { boolean: error } = useBoolean()
    const { boolean: loading, off: offLoading } = useBoolean(true)

    React.useEffect(() => {
        offEnd()
        setSkip(0)
        setResult([])
    }, [param.search])

    React.useEffect(() => {

        (async () => {
            const res = await handleRequest<typeof param, { data: T[]; total: number }>({
                data: { ...param, skip },
                fetch: fn,
            });
            console.log(res)
            if (res && res[arrayKey]) {
                setResult((prev) => [...prev, ...res[arrayKey]]);
                setSkip((prev) => {
                    const nextSkip = prev + param.take;
                    if (res.total <= nextSkip) onEnd();
                    return nextSkip;
                });
                offLoading()
            }
        })();
    }, [_next, param.search])

    return { result, next, loading, end, error }
}
