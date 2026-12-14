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
                    'flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition-colors',
                    multiple && 'bg-darkness',
                    !multiple && 'hover:bg-darkness',
                    isActive
                        ? 'text-dragon-text-primary'
                        : 'text-dragon-text-secondary hover:text-dragon-text-primary',
                    isActive &&
                    (multiple
                        ? 'outline outline-1 outline-dragon ring-1 ring-dragon-magic'
                        : 'bg-dragon-magic/20'),
                    disabled && 'cursor-not-allowed opacity-50',
                )}
            >
                <span className={cn('text-left', !multiple && 'truncate')}>{label}</span>
                {isActive && (
                    <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="shrink-0 text-dragon"
                    >
                        <polyline points="20 6 9 17 4 12" />
                    </svg>
                )}
            </button>
        );
    },
);

Option.displayName = 'Option';
