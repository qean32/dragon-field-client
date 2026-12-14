import { useCallback, useEffect, useRef, useState } from 'react';
import { handleRequest } from '../func';

type ParsedError = { code: string; message: string };

type UseGetRequestOptions<T, R, P = void> = {
    buildData: (params: P) => T;
    fetch: (data: T) => Promise<R>;
    params: P;
    enabled?: boolean;
    depsKey?: string | number;
    onSuccess?: (data: R) => void;
    onError?: (err: ParsedError) => void;
    onSettled?: () => void;
    resetOnLoad?: boolean;
};

type UseGetRequestResult<R> = {
    loading: boolean;
    error: ParsedError | null;
    data: R | null;
    refetch: () => void;
};

export const useGetRequest = <T, R, P = void>(
    opts: UseGetRequestOptions<T, R, P>,
): UseGetRequestResult<R> => {
    const {
        buildData,
        fetch,
        params,
        enabled = true,
        depsKey,
        onSuccess,
        onError,
        onSettled,
        resetOnLoad = false,
    } = opts;

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<ParsedError | null>(null);
    const [data, setData] = useState<R | null>(null);
    const [tick, setTick] = useState(0);

    const fetchRef = useRef(fetch);
    const buildRef = useRef(buildData);
    const paramsRef = useRef(params);
    const onSuccessRef = useRef(onSuccess);
    const onErrorRef = useRef(onError);
    const onSettledRef = useRef(onSettled);

    useEffect(() => {
        fetchRef.current = fetch;
        buildRef.current = buildData;
        paramsRef.current = params;
        onSuccessRef.current = onSuccess;
        onErrorRef.current = onError;
        onSettledRef.current = onSettled;
    });

    const refetch = useCallback(() => setTick((t) => t + 1), []);

    const paramsKey = depsKey ?? safeStringify(params);

    useEffect(() => {
        if (!enabled) {
            setLoading(false);
            return;
        }

        const controller = new AbortController();
        let cancelled = false;

        (async () => {
            setLoading(true);
            setError(null);
            if (resetOnLoad) setData(null);

            const result = await handleRequest<T, R>({
                data: buildRef.current(paramsRef.current),
                fetch: (d) => fetchRef.current(d),
                signal: controller.signal,
                callback: (r) => {
                    if (cancelled) return;
                    setData(r);
                    onSuccessRef.current?.(r);
                },
                errcallback: (err) => {
                    if (cancelled) return;
                    setError(err);
                    onErrorRef.current?.(err);
                },
            });

            if (cancelled) return;
            setLoading(false);
            onSettledRef.current?.();
            void result;
        })();

        return () => {
            cancelled = true;
            controller.abort();
            setLoading(false);
        };
    }, [enabled, paramsKey, tick, resetOnLoad]);

    return { loading, error, data, refetch };
};

function safeStringify(value: unknown): string {
    try {
        return JSON.stringify(value) ?? String(value);
    } catch {
        return String(value);
    }
}
