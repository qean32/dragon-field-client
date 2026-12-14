import * as React from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import type { StatKit } from '@/model';
import type { cardFormSchema } from '@/model';
import { cn } from '@/lib/func';
import {
    evaluateFormula,
    parseAttributes,
    stringifyAttributes,
} from '@/lib/func/attributes';

interface Props {
    name: 'attributes';
    statKit?: StatKit | null;
    className?: string;
    disabled?: boolean;
}

export const AttributesInput = ({ name, statKit, className, disabled = false }: Props) => {
    const { setValue, getValues, control } = useFormContext<cardFormSchema>();
    const raw = useWatch({ control, name }) as string | undefined;
    const stats = statKit?.stats ?? [];

    const current = React.useMemo(() => parseAttributes(raw), [raw]);

    const computed = React.useMemo(() => {
        const result: Record<string, number | null> = {};
        for (const stat of stats) {
            if (stat.formula) {
                result[stat.name] = evaluateFormula(stat.formula, current);
            }
        }
        return result;
    }, [stats, current]);

    const statsKey = React.useMemo(() => stats.map((s) => s.id).join(','), [stats]);

    React.useEffect(() => {
        if (!stats.length) return;
        const parsed = parseAttributes(getValues(name));
        const next = { ...parsed };
        let changed = false;
        for (const stat of stats) {
            if (!stat.formula) continue;
            const value = evaluateFormula(stat.formula, parsed);
            if (value !== null && next[stat.name] !== value) {
                next[stat.name] = value;
                changed = true;
            }
        }
        if (changed) {
            setValue(name, stringifyAttributes(next), {
                shouldDirty: false,
                shouldValidate: false,
            });
        }
    }, [statsKey, name, setValue, getValues]);

    const update = React.useCallback(
        (key: string, value: string) => {
            const parsed = parseAttributes(getValues(name));
            const trimmed = value.trim().replace(',', '.');
            if (trimmed === '' || trimmed === '-' || trimmed === '.') {
                parsed[key] = null;
            } else {
                const num = Number(trimmed);
                parsed[key] = Number.isFinite(num) ? num : null;
            }
            setValue(name, stringifyAttributes(parsed), {
                shouldDirty: true,
                shouldValidate: true,
            });
        },
        [name, setValue, getValues],
    );

    if (!stats.length) {
        return (
            <div className={cn('text-sm text-zinc-500', className)}>
                У категории нет статов — атрибуты не требуются.
            </div>
        );
    }

    return (
        <div className={cn('flex flex-col gap-3', className)}>
            {stats.map((stat) => {
                const isCalculated = !!stat.formula;
                const rawValue = current[stat.name] ?? null;
                const value = isCalculated ? computed[stat.name] ?? rawValue : rawValue;
                const displayValue = value === null || value === undefined ? '' : String(value);
                const inputId = `attr-${stat.id}`;

                return (
                    <div
                        key={stat.id}
                        className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,2fr)] items-center gap-4"
                    >
                        <label
                            htmlFor={inputId}
                            className="flex h-11 items-center justify-center rounded-xl bg-zinc-300 px-4 text-sm font-medium text-zinc-800"
                            title={stat.description}
                        >
                            {stat.name}
                            {isCalculated && (
                                <span className="ml-2 text-xs text-zinc-500">(по формуле)</span>
                            )}
                        </label>
                        <span className="text-zinc-500" aria-hidden="true">→</span>
                        {isCalculated ? (
                            <span
                                id={inputId}
                                className="flex h-11 w-full items-center rounded-xl bg-zinc-200 px-4 text-sm text-zinc-900"
                                aria-readonly="true"
                            >
                                {displayValue || '—'}
                            </span>
                        ) : (
                            <input
                                id={inputId}
                                type="text"
                                inputMode="decimal"
                                placeholder="—"
                                value={displayValue}
                                onChange={(e) => update(stat.name, e.target.value)}
                                disabled={disabled}
                                aria-label={stat.name}
                                className={cn(
                                    'h-11 w-full rounded-xl bg-zinc-200 px-4 text-sm text-zinc-900',
                                    'placeholder:text-zinc-400 outline-none transition',
                                    'focus:bg-zinc-100 focus:ring-2 focus:ring-zinc-400',
                                    'disabled:cursor-not-allowed disabled:opacity-50',
                                )}
                            />
                        )}
                    </div>
                );
            })}
        </div>
    );
};
