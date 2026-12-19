import { useEffect, useState } from 'react';
import { handleRequest } from '../func';
import { useBoolean } from './use-boolean';

type ParsedError = { code: string; message: string };

type UseGetRequestOptions<Param, Response> = {
    fetch: (data: Param) => Promise<Response>;
    params: Param;
    onSuccess?: (data: Response) => void;
    errcallback?: (err: ParsedError) => void;
};

type UseGetRequestResult<R> = {
    loading: boolean;
    error: boolean;
    result: R | null;
    refetch: () => void;
};

export const useGetRequest = <Param, Response>(
    opts: UseGetRequestOptions<Param, Response>,
): UseGetRequestResult<Response> => {
    const {
        fetch,
        params,
        onSuccess
    } = opts;

    const { boolean: loading, on: onLoading, off: offLoading } = useBoolean();
    const { boolean: error, on: onError } = useBoolean();
    const [result, setResult] = useState<Response | null>(null);
    const { boolean: tick, swap: refetch } = useBoolean()

    useEffect(() => {
        (async () => {
            onLoading();
            onError();

            const result = await handleRequest<Param, Response>({
                data: params,
                fetch: (d) => fetch(d),
            });

            if (result) {
                setResult(result)
                if (onSuccess) {
                    onSuccess(result)
                }
            }
            offLoading();
        })()
    }, [tick]);

    return { loading, error, result, refetch };
};
