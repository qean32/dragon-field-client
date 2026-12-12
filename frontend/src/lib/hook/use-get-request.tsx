import { useCallback, useEffect, useRef, useState } from "react"
import { handleRequest } from "../func"

type UseGetRequestOptions<T, R, P = void> = {
    /** Функция, которая из внешних параметров строит `data` для gRPC-вызова. */
    buildData: (params: P) => T
    /** gRPC-метод, принимающий `T` и возвращающий `Promise<R>`. */
    fetch: (data: T) => Promise<R>
    /** Параметры, при изменении которых нужно повторить запрос. */
    params: P
    /** Запускать ли запрос (например, пока нет id — не запускать). */
    enabled?: boolean
    /** Колбэк при успехе. */
    onSuccess?: (data: R) => void
    /** Колбэк при ошибке. */
    onError?: (err: unknown) => void
}

type UseGetRequestResult<R> = {
    loading: boolean
    error: boolean
    data: R | null
    refetch: () => void
}

export const useGetRequest = <T, R, P = void>(
    opts: UseGetRequestOptions<T, R, P>,
): UseGetRequestResult<R> => {
    const {
        buildData,
        fetch,
        params,
        enabled = true,
        onSuccess,
        onError,
    } = opts

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(false)
    const [data, setData] = useState<R | null>(null)
    const [tick, setTick] = useState(0)

    const fetchRef = useRef(fetch)
    const buildRef = useRef(buildData)
    const onSuccessRef = useRef(onSuccess)
    const onErrorRef = useRef(onError)
    fetchRef.current = fetch
    buildRef.current = buildData
    onSuccessRef.current = onSuccess
    onErrorRef.current = onError

    const refetch = useCallback(() => setTick((t) => t + 1), [])

    useEffect(() => {
        if (!enabled) return

        let cancelled = false;
        (async () => {
            setLoading(true)
            setError(false)

            await handleRequest<T, R>({
                data: buildRef.current(params),
                fetch: (d) => fetchRef.current(d),
                callback: (r) => {
                    if (cancelled) return
                    setData(r)
                    onSuccessRef.current?.(r)
                },
                errcallback: () => {
                    if (cancelled) return
                    setError(true)
                    onErrorRef.current?.(undefined)
                },
            })

            if (!cancelled) setLoading(false)
        })()

        return () => { cancelled = true }
    }, [enabled, tick])

    return { loading, error, data, refetch }
}
