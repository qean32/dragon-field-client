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

    // Пересчитываем формулы при изменении ручных значений (raw) или списка статов
    React.useEffect(() => {
        if (!stats.length) return;
        const parsed = parseAttributes(getValues(name));
        const next = { ...parsed };
        let changed = false;

        for (const stat of stats) {
            if (!stat.formula) continue;
            const value = evaluateFormula(stat.formula, parsed);
            // Если формула вычислилась — записываем; если нет — очищаем (null)
            if (next[stat.name] !== value) {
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
    }, [statsKey, raw, name, setValue, getValues]);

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
            <p className={cn('text-sm text-text-muted', className)}>
                У категории нет статов — атрибуты не требуются.
            </p>
        );
    }

    return (
        <div className={cn('flex flex-col gap-4', className)}>
            {stats.map((stat) => {
                const isCalculated = !!stat.formula;
                const rawValue = current[stat.name] ?? null;
                // Для формульных — берём вычисленное, для ручных — из формы
                const value = isCalculated ? computed[stat.name] : rawValue;
                const displayValue =
                    value === null || value === undefined ? '' : String(value);
                const inputId = `attr-${stat.id}`;

                return (
                    <div key={stat.id} className="flex flex-col gap-1.5">
                        <label
                            htmlFor={inputId}
                            className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-text-secondary"
                            title={stat.description}
                        >
                            <span>{stat.name}</span>
                            {isCalculated && (
                                <span className="rounded-md bg-dragon-soft px-1.5 py-0.5 text-[10px] font-normal normal-case tracking-normal text-magic-light">
                                    по формуле
                                </span>
                            )}
                        </label>

                        {isCalculated ? (
                            <div
                                id={inputId}
                                aria-readonly="true"
                                className={cn(
                                    'flex h-11 w-full items-center rounded-xl border border-border bg-dark-sm px-4 text-sm text-text-primary',
                                    'cursor-default select-none',
                                )}
                            >
                                {displayValue || (
                                    <span className="text-text-muted">—</span>
                                )}
                            </div>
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
                                    'h-11 w-full rounded-xl border border-border bg-dark-sm px-4 text-sm text-text-primary',
                                    'placeholder:text-text-muted outline-none transition',
                                    'hover:border-border-hover',
                                    'focus:border-dragon focus:bg-dark-card focus:ring-2 focus:ring-dragon/30',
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
