import React from 'react';

/**
 * Возвращает отложенное (debounced) значение.
 * Полезно для поисковых полей и других сценариев с частыми изменениями.
 */
export function useDebounce<T>(value: T, delay: number = 400): T {
    const [debouncedValue, setDebouncedValue] = React.useState<T>(value);

    React.useEffect(() => {
        const timeout = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => clearTimeout(timeout);
    }, [value, delay]);

    return debouncedValue;
}

/**
 * Возвращает debounced-версию колбэка.
 * Вызов откладывается на delay мс после последнего вызова.
 */
export function useDebouncedCallback<T extends (...args: any[]) => any>(
    callback: T,
    delay: number = 400,
): T {
    const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
    const callbackRef = React.useRef<T>(callback);

    callbackRef.current = callback;

    const debounced = React.useCallback((...args: unknown[]) => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
            callbackRef.current(...args);
        }, delay);
    }, [delay]);

    React.useEffect(() => {
        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, []);

    return debounced as unknown as T;
}