import * as React from 'react';
import { cn } from '@/lib/func';
import { Portal } from '@/component/core';
import { Option } from './option';
import { useSelect, useLocalFilter } from '@/lib/hook';
import { ControlledSearch } from './controlled-search';
import { useFormContext } from 'react-hook-form';
import { HiddenButton } from '../hidden-button';

interface Props {
    icon: React.ReactNode;
    title: string;
    options: { value: number; label: string }[];
    className?: string;
    value?: number[];
    name: string;
    defaultValue?: number[];
    onChange?: (values: number[]) => void;
}

export const MultipleSelect = ({
    icon,
    title,
    options,
    className,
    name,
    value: valueProp,
    defaultValue,
    onChange,
}: Props) => {
    const { setValue, getValues } = useFormContext();

    const [innerValue, setInnerValue] = React.useState<number[]>(
        ((getValues(name) as unknown) as number[] | undefined) ?? defaultValue ?? [],
    );
    const values = valueProp ?? innerValue;

    React.useEffect(() => {
        setValue(name, values, { shouldValidate: true });
    }, [name, values, setValue]);

    const [query, setQuery] = React.useState('');

    const { open, state, triggerRef, toggleMenu, panelProps } = useSelect({
        widthMultiplier: 2,
    });

    const selectedLabel = React.useMemo(() => {
        if (values.length === 0) return '';
        if (values.length <= 2) {
            return values
                .map((v) => options.find((o) => o.value === v)?.label ?? String(v))
                .join(', ');
        }
        return `Выбрано: ${values.length}`;
    }, [values, options]);

    const stringOptions = React.useMemo(
        () => options.map((o) => ({ value: String(o.value), label: o.label })),
        [options],
    );

    const { filtered: filteredOptions, isEmpty } = useLocalFilter({
        options: stringOptions,
        query,
    });

    const commit = (next: number[]) => {
        if (valueProp === undefined) setInnerValue(next);
        onChange?.(next);
    };

    const handleSelect = (val: number) => {
        const next = values.includes(val)
            ? values.filter((v) => v !== val)
            : [...values, val];
        commit(next);
    };

    const handleReset = () => {
        commit([]);
        toggleMenu();
    };

    React.useEffect(() => {
        if (!open) setQuery('');
    }, [open]);

    const isActive = values.length !== 0;

    return (
        <div className={cn('flex w-full flex-col gap-2', className)}>
            <div className="flex items-center gap-2 pl-2 text-dragon-magic">
                <span className="flex h-4 w-5 items-center justify-center">{icon}</span>
                <span className="text-[11px] font-bold sm:text-[12px] 2xl:text-[13px]">{title}</span>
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
                    // isActive && 'outline-dragon outline',
                )}
            >
                <span className={cn('truncate text-sm font-medium', isActive && 'text-dragon')}>
                    {selectedLabel || '-'}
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
                        aria-multiselectable
                        className={cn(
                            'z-50 flex flex-col rounded-xl bg-dark-primary p-3',
                            'shadow-[0_5px_6px_rgba(220,38,38,0.020)]',
                            'transition-all duration-150 ease-out origin-top',
                            state === 'open'
                                ? 'scale-100 opacity-100 translate-y-0'
                                : 'scale-95 opacity-0 -translate-y-1',
                        )}
                    >
                        <div className="pb-2">
                            <ControlledSearch setValue={setQuery} value={query} />
                        </div>

                        <div className="flex max-h-[40vh] flex-row flex-wrap gap-2">
                            {!isEmpty ? (
                                filteredOptions.map((opt) => {
                                    const numVal = Number(opt.value);
                                    return (
                                        <Option
                                            key={opt.value}
                                            multiple
                                            label={opt.label}
                                            isActive={values.includes(numVal)}
                                            onClick={() => handleSelect(numVal)}
                                        />
                                    );
                                })
                            ) : (
                                <span className="px-3 py-2 text-sm text-dragon-text-secondary">
                                    Ничего не найдено
                                </span>
                            )}
                        </div>

                        <div className="mt-2 w-fit py-1 pt-2">
                            <HiddenButton
                                onClick={handleReset}
                                className="w-full rounded-lg px-3 py-2 text-sm font-medium transition-colors"
                            >
                                Сбросить
                            </HiddenButton>
                        </div>
                    </div>
                </Portal>
            )}
        </div>
    );
};
