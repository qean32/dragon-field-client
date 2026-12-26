import * as React from 'react';
import { useFormContext } from 'react-hook-form';
import { cn } from '@/lib/func';
import { Option } from './option';
import { useSelect, useLocalFilter } from '@/lib/hook';
import { ControlledSearch } from '../controlled-search';
import { TextButton } from '../hidden-button';

interface OptionItem {
    value: number;
    label: string;
}

interface Props {
    icon: React.ReactNode;
    title: string;
    options: OptionItem[];
    className?: string;
    value?: number[];
    name: string;
    defaultValue?: number[];
    onChange?: (values: number[]) => void;
    disabled?: boolean;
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
    disabled = false,
}: Props) => {
    const { setValue, watch } = useFormContext();

    const formValue = watch(name) as number[] | undefined;
    const values = React.useMemo<number[]>(() => {
        if (valueProp !== undefined) return valueProp;
        if (formValue !== undefined) return formValue;
        return defaultValue ?? [];
    }, [valueProp, formValue, defaultValue]);

    const [query, setQuery] = React.useState('');
    const { open, state, triggerRef, toggleMenu, closeMenu, panelProps } = useSelect({
        widthMultiplier: 2,
    });

    React.useEffect(() => {
        setValue(name, values, { shouldValidate: true, shouldDirty: true });
    }, [name, values, setValue]);

    const selectedSet = React.useMemo(() => new Set(values), [values]);
    const optionMap = React.useMemo(
        () => new Map(options.map((o) => [o.value, o.label])),
        [options],
    );

    const selectedLabel = React.useMemo(() => {
        if (values.length === 0) return '';
        if (values.length <= 2) {
            return values
                .map((v) => optionMap.get(v) ?? String(v))
                .join(', ');
        }
        return `Выбрано: ${values.length}`;
    }, [values, optionMap]);

    const { filtered: filteredOptions, isEmpty } = useLocalFilter({
        options,
        query,
    });

    const commit = React.useCallback(
        (next: number[]) => {
            onChange?.(next);
            if (valueProp !== undefined) return;
            setValue(name, next, { shouldValidate: true, shouldDirty: true });
        },
        [valueProp, onChange, name, setValue],
    );

    const handleSelect = React.useCallback(
        (val: number) => {
            const next = selectedSet.has(val)
                ? values.filter((v) => v !== val)
                : [...values, val];
            commit(next);
        },
        [values, selectedSet, commit],
    );

    const handleReset = React.useCallback(() => {
        commit([]);
        closeMenu();
    }, [commit, closeMenu]);

    React.useEffect(() => {
        if (!open) setQuery('');
    }, [open]);

    const isActive = values.length !== 0;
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
                        aria-multiselectable="true"
                        className={cn(
                            'absolute z-50 flex flex-col rounded-xl bg-dark-primary p-3',
                            'shadow-[0_5px_6px_rgba(220,38,38,0.020)]',
                            'transition-all duration-150 ease-out',
                            origin,
                            state === 'open'
                                ? 'scale-100 opacity-100 translate-y-0'
                                : 'scale-95 opacity-0 -translate-y-1',
                        )}
                    >
                        <div className="pb-2">
                            <ControlledSearch setValue={setQuery} value={query} />
                        </div>

                        <div
                            role="group"
                            className="flex max-h-[30vh] flex-row flex-wrap gap-2 overflow-y-auto p-1"
                        >
                            {!isEmpty ? (
                                filteredOptions.map((opt) => (
                                    <Option
                                        key={opt.value}
                                        value={opt.value}
                                        multiple
                                        label={opt.label}
                                        isActive={selectedSet.has(opt.value)}
                                        onSelect={handleSelect}
                                    />
                                ))
                            ) : (
                                <span className="px-3 py-2 text-sm text-dragon-text-secondary">
                                    Ничего не найдено
                                </span>
                            )}
                        </div>

                        <div className="mt-2 w-fit py-1 pt-2">
                            <TextButton
                                onClick={handleReset}
                                className="w-full rounded-lg px-3 py-2 text-sm font-medium transition-colors"
                            >
                                Сбросить
                            </TextButton>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
