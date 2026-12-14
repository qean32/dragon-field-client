import React from "react";

export function useDebounce<T>(value: T, delay: number = 400): T {
    const [debouncedValue, setDebouncedValue] = React.useState<T>(value)

    React.useEffect(() => {
        const timeOut = setTimeout(() => {
            setDebouncedValue(value)
        }, delay)

        return () => clearTimeout(timeOut)
    }, [value, delay])

    return debouncedValue
}

export function useDebouncedCallback<T extends (...args: any[]) => void>(
    callback: T,
    delay: number = 400
): T {
    const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
    const callbackRef = React.useRef(callback)

    callbackRef.current = callback

    const debounced = React.useCallback((...args: any[]) => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current)
        timeoutRef.current = setTimeout(() => {
            callbackRef.current(...args)
        }, delay)
    }, [delay])

    React.useEffect(() => {
        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current)
        }
    }, [])

    return debounced as T
}
