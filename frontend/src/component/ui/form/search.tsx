import type * as React from 'react';
import { useFormContext } from 'react-hook-form';
import { cn } from '@/lib/func';

interface Props {
    name?: string;
    placeholder?: string;
    className?: string;
    disabled?: boolean;
    stopPropagation?: boolean;
}

export const Search: React.FC<Props> = ({
    name = 'search',
    placeholder = 'Поиск...',
    className,
    disabled = false,
    stopPropagation = false,
}) => {
    const { register } = useFormContext();

    return (
        <input
            {...register(name)}
            type="search"
            placeholder={placeholder}
            disabled={disabled}
            aria-label={placeholder}
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
            onClick={stopPropagation ? (e) => e.stopPropagation() : undefined}
            className={cn(
                'w-full rounded-lg border border-transparent bg-dark-primary px-3 py-2 text-sm',
                'text-dragon-text-primary placeholder:text-dragon-text-secondary',
                'outline-none transition-colors',
                'focus:border-dragon-magic focus:ring-1 focus:ring-dragon-magic/40',
                'disabled:cursor-not-allowed disabled:opacity-50',
                className,
            )}
        />
    );
};
