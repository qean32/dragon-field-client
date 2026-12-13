import * as React from 'react';
import { cn } from '@/lib/func';
import { Portal } from '@/component/core';
import { Option, type optionInterface } from './option';
import { useSelect } from '@/lib/hook';
import { useFormContext } from 'react-hook-form';

interface Props {
    icon: React.ReactNode;
    title: string;
    options: optionInterface[];
    className?: string;
    value?: string;
    name: string;
    defaultValue?: string;
    onChange?: (value: number) => void;
    anyLabel?: string;
}

const ANY_VALUE = 0;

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
}: Props) => {
    const { setValue } = useFormContext();

    const isControlled = valueProp !== undefined;

    const [innerValue, setInnerValue] = React.useState<number>(() => {
        if (defaultValue == null || defaultValue === '') return ANY_VALUE;
        const n = Number(defaultValue);
        return Number.isFinite(n) ? n : ANY_VALUE;
    });

    const normalizedProp =
        valueProp == null || valueProp === ''
            ? ANY_VALUE
            : Number(valueProp);

    const value = isControlled
        ? Number.isFinite(normalizedProp)
            ? normalizedProp
            : ANY_VALUE
        : innerValue;

    const isChanged = value !== ANY_VALUE;

    const { open, state, triggerRef, toggleMenu, closeMenu, panelProps } = useSelect();

    const selectedOption = options.find((o) => Number(o.value) === value);
    const selectedLabel =
        value === ANY_VALUE ? anyLabel : selectedOption?.label ?? anyLabel;

    const handleSelect = (val: number) => {
        if (!isControlled) {
            setInnerValue(val);
        }
        onChange?.(val);
        setValue(name, val === ANY_VALUE ? undefined : val, {
            shouldValidate: true,
            shouldDirty: true,
        });
        closeMenu();
    };

    return (
        <div className={cn('flex w-full flex-col gap-2', className)}>
            <div className="flex items-center gap-2 pl-2 text-dragon-magic">
                <span className="flex h-4 w-5 items-center justify-center">{icon}</span>
                <span className="text-[11px] font-bold sm:text-[12px] 2xl:text-[13px]">
                    {title}
                </span>
            </div>

            <button
                ref={triggerRef}
                type="button"
                onClick={toggleMenu}
                aria-haspopup="listbox"
                aria-expanded={open}
                className={cn(
                    'flex w-full min-w-0 items-center justify-between gap-2',
                    'rounded-xl border border-transparent bg-dark-primary px-3 py-2.5 sm:px-4 sm:py-3',
                    'cursor-pointer transition-colors',
                    // isChanged && 'outline-dragon outline',
                )}
            >
                <span
                    className={cn(
                        'truncate text-sm font-medium',
                        isChanged && 'text-dragon',
                    )}
                >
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
                    className={cn(
                        'shrink-0 text-dragon-text-secondary transition-transform duration-200',
                        open && 'rotate-180',
                    )}
                >
                    <path d="M6 9l6 6 6-6" />
                </svg>
            </button>

            {open && (
                <Portal>
                    <div
                        {...panelProps}
                        role="listbox"
                        className={cn(
                            'z-50 flex flex-col gap-1 rounded-xl bg-dark-primary p-1.5',
                            'shadow-[0_5px_6px_rgba(220,38,38,0.020)]',
                            'transition-all duration-150 ease-out origin-top',
                            state === 'open'
                                ? 'scale-100 opacity-100 translate-y-0'
                                : 'scale-95 opacity-0 -translate-y-1',
                        )}
                    >
                        <Option
                            key={ANY_VALUE}
                            label={anyLabel}
                            isActive={value === ANY_VALUE}
                            onClick={() => handleSelect(ANY_VALUE)}
                        />
                        {options.map((opt) => (
                            <Option
                                key={opt.value}
                                label={opt.label}
                                isActive={Number(opt.value) === value}
                                onClick={() => handleSelect(Number(opt.value))}
                            />
                        ))}
                    </div>
                </Portal>
            )}
        </div>
    );
};
