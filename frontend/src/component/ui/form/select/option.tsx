import * as React from 'react';
import { cn } from '@/lib/func';

export interface OptionItem {
    value: number;
    label: string;
}

interface Props {
    value: number;
    label: string;
    isActive: boolean;
    onSelect: (value: number) => void;
    multiple?: boolean;
    disabled?: boolean;
    id?: string;
}

export const Option = React.memo(
    ({ value, label, isActive, onSelect, multiple = false, disabled = false, id }: Props) => {
        const handleClick = React.useCallback(() => {
            if (disabled) return;
            onSelect(value);
        }, [disabled, onSelect, value]);

        return (
            <button
                id={id}
                type="button"
                role="option"
                aria-selected={isActive}
                aria-disabled={disabled || undefined}
                disabled={disabled}
                tabIndex={-1}
                onClick={handleClick}
                title={!multiple ? label : undefined}
                className={cn(
                    'flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition-colors',
                    multiple && 'bg-darkness',
                    !multiple && 'hover:bg-darkness',
                    isActive && 'text-dragon',
                    isActive &&
                    (multiple
                        ? 'outline-1 outline-dragon text-dragon'
                        : 'bg-dragon-magic/20'),
                    disabled && 'cursor-not-allowed opacity-50',
                )}
            >
                {label}
            </button>
        );
    },
);

Option.displayName = 'Option';
