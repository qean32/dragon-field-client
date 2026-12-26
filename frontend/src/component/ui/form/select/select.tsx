import * as React from 'react';
import { useFormContext } from 'react-hook-form';
import { cn } from '@/lib/func';
import { Option, type OptionItem } from './option';
import { useSelect } from '@/lib/hook';

interface Props {
    icon: React.ReactNode;
    title: string;
    options: OptionItem[];
    className?: string;
    value?: number | string | null;
    name: string;
    defaultValue?: number | string | null;
    onChange?: (value: number) => void;
    anyLabel?: string;
    disabled?: boolean;
}

const ANY_VALUE = -1;

const toNumber = (v: number | string | null | undefined, fallback = ANY_VALUE): number => {
    if (v == null || v === '') return fallback;
    const n = Number(v);
    return Number.isFinite(n) ? n : fallback;
};

export const Select = ({
    icon,
    title,
    options,
    className,
    name,
    value: valueProp,
    defaultValue,
    onChange,
    anyLabel = 'Любой',
    disabled = false,
}: Props) => {
    const { setValue } = useFormContext();

    const isControlled = valueProp !== undefined;

    const [innerValue, setInnerValue] = React.useState<number>(() =>
        toNumber(defaultValue),
    );

    const value = isControlled ? toNumber(valueProp) : innerValue;
    const isChanged = value !== ANY_VALUE;

    const { open, state, triggerRef, toggleMenu, closeMenu, panelProps } = useSelect();

    const optionMap = React.useMemo(
        () => new Map(options.map((o) => [Number(o.value), o])),
        [options],
    );

    const selectedLabel = React.useMemo(() => {
        if (value === ANY_VALUE) return anyLabel;
        return optionMap.get(value)?.label ?? anyLabel;
    }, [value, optionMap, anyLabel]);

    const handleSelect = React.useCallback(
        (val: number) => {
            if (!isControlled) setInnerValue(val);
            onChange?.(val);
            setValue(name, val === ANY_VALUE ? null : val, {
                shouldValidate: true,
                shouldDirty: true,
            });
            closeMenu();
        },
        [isControlled, onChange, setValue, name, closeMenu],
    );

    const panelId = React.useId();
    const origin = 'origin-top';

    return (
        <div className={cn('flex w-full flex-col gap-2', className)}>
            <div className="flex items-center gap-2 pl-2 text-dragon-magic">
                <span className="flex h-4 w-5 items-center justify-center" aria-hidden="true">
                    {icon}
                </span>
                <span className="text-[11px] font-bold sm:text-[12px] 2xl:text-[13px]">{title}</span>
            </div>

            <div className="relative">
                <button
                    ref={triggerRef}
                    type="button"
                    onClick={toggleMenu}
                    disabled={disabled}
                    aria-haspopup="listbox"
                    aria-expanded={open}
                    aria-controls={open ? panelId : undefined}
                    className={cn(
                        'flex w-full min-w-0 items-center justify-between gap-2',
                        'rounded-xl border border-transparent bg-dark-primary px-3 py-2.5 sm:px-4 sm:py-3',
                        'cursor-pointer transition-colors',
                        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dragon',
                        disabled && 'cursor-not-allowed opacity-50',
                    )}
                >
                    <span className={cn('truncate text-sm font-medium', isChanged && 'text-dragon')}>
                        {selectedLabel}
                    </span>
                    <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className={cn(
                            'shrink-0 text-dragon-text-secondary transition-transform duration-200',
                            open && 'rotate-180',
                        )}
                    >
                        <path d="M6 9l6 6 6-6" />
                    </svg>
                </button>

                {open && (
                    <div
                        {...panelProps}
                        id={panelId}
                        role="listbox"
                        className={cn(
                            'absolute z-50 flex max-h-[40vh] flex-col gap-1 overflow-y-auto rounded-xl bg-dark-primary p-1.5',
                            'shadow-[0_5px_6px_rgba(220,38,38,0.020)]',
                            'transition-all duration-150 ease-out',
                            origin,
                            state === 'open'
                                ? 'scale-100 opacity-100 translate-y-0'
                                : 'scale-95 opacity-0 -translate-y-1',
                        )}
                    >
                        <Option
                            value={ANY_VALUE}
                            label={anyLabel}
                            isActive={value === ANY_VALUE}
                            onSelect={handleSelect}
                        />
                        {options.map((opt) => {
                            const num = Number(opt.value);
                            return (
                                <Option
                                    key={opt.value}
                                    value={num}
                                    label={opt.label}
                                    isActive={num === value}
                                    onSelect={handleSelect}
                                />
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};
