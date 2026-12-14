import React from 'react';
import { cn } from '@/lib/func';

interface Props {
    value: string;
    setValue: (value: string) => void;
    placeholder?: string;
    className?: string;
    debounceMs?: number;
    disabled?: boolean;
    type?: 'text' | 'search';
    id?: string;
    name?: string;
    'aria-label'?: string;
    onBlur?: () => void;
    onFocus?: () => void;
    onEnter?: (value: string) => void;
    onClear?: () => void;
}

export const ControlledSearch: React.FC<Props> = ({
    value,
    setValue,
    placeholder = 'Поиск...',
    className,
    debounceMs = 0,
    disabled = false,
    type = 'search',
    id,
    name,
    'aria-label': ariaLabel,
    onBlur,
    onFocus,
    onEnter,
    onClear,
}) => {
    const [local, setLocal] = React.useState(value);
    const setValueRef = React.useRef(setValue);
    const lastEmittedRef = React.useRef(value);
    const isFirstRender = React.useRef(true);

    React.useEffect(() => {
        setValueRef.current = setValue;
    });

    React.useEffect(() => {
        if (value === lastEmittedRef.current) return;
        lastEmittedRef.current = value;
        setLocal(value);
    }, [value]);

    React.useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        if (debounceMs <= 0) return;
        if (local === lastEmittedRef.current) return;

        const timer = setTimeout(() => {
            lastEmittedRef.current = local;
            setValueRef.current(local);
        }, debounceMs);

        return () => clearTimeout(timer);
    }, [local, debounceMs]);

    const handleChange = React.useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            const next = e.target.value;
            setLocal(next);
            if (debounceMs <= 0) {
                lastEmittedRef.current = next;
                setValueRef.current(next);
            }
        },
        [debounceMs],
    );

    const handleKeyDown = React.useCallback(
        (e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key === 'Enter') {
                onEnter?.(local);
            } else if (e.key === 'Escape') {
                setLocal('');
                lastEmittedRef.current = '';
                setValueRef.current('');
                onClear?.();
            }
        },
        [local, onEnter, onClear],
    );

    return (
        <div className={cn('relative', className)}>
            <input
                id={id}
                name={name}
                type={type}
                value={local}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                onBlur={onBlur}
                onFocus={onFocus}
                placeholder={placeholder}
                disabled={disabled}
                aria-label={ariaLabel ?? placeholder}
                autoComplete="off"
                spellCheck={false}
                enterKeyHint="search"
                className={cn(
                    'w-full rounded-lg border border-transparent bg-darkness px-3 py-2 text-sm',
                    'text-dragon-text-primary placeholder:text-dragon-text-secondary',
                    'outline-none transition-colors',
                    'focus:border-border-hover focus:ring-1 focus:ring-platinum/30',
                    'disabled:cursor-not-allowed disabled:opacity-50',
                )}
            />
            {type === 'search' && local && !disabled && (
                <button
                    type="button"
                    onClick={() => {
                        setLocal('');
                        lastEmittedRef.current = '';
                        setValueRef.current('');
                        onClear?.();
                    }}
                    aria-label="Очистить поиск"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-dragon-text-secondary hover:text-dragon-text-primary"
                >
                    <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden="true"
                    >
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                </button>
            )}
        </div>
    );
};
