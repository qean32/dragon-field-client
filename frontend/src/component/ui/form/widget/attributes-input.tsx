import { useEffect } from 'react';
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
}

export const AttributesInput = ({ name, statKit, className }: Props) => {
    const { setValue, getValues, control } = useFormContext<cardFormSchema>();
    const raw = useWatch({ control, name }) as string | undefined;

    const current = parseAttributes(raw);
    const stats = statKit?.stats ?? [];

    // Авто‑расчёт вычисляемых статов (у которых есть формула)
    useEffect(() => {
        if (!stats.length) return;
        const parsed = parseAttributes(getValues(name));
        const next = { ...parsed };
        let changed = false;
        for (const stat of stats) {
            if (!stat.formula) continue;
            const computed = evaluateFormula(stat.formula, parsed);
            if (computed !== null && next[stat.name] !== computed) {
                next[stat.name] = computed;
                changed = true;
            }
        }
        if (changed) {
            setValue(name, stringifyAttributes(next), {
                shouldDirty: false,
                shouldValidate: false,
            });
        }
    }, [stats.map((s) => s.id).join(','), getValues(name), setValue, name]);

    const update = (key: string, value: string) => {
        const parsed = parseAttributes(getValues(name));
        const trimmed = value.trim();
        if (trimmed === '') {
            parsed[key] = null;
        } else {
            const num = Number(trimmed.replace(',', '.'));
            parsed[key] = Number.isFinite(num) ? num : null;
        }
        setValue(name, stringifyAttributes(parsed), {
            shouldDirty: true,
            shouldValidate: true,
        });
    };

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
                let value: number | null = current[stat.name] ?? null;
                if (isCalculated) {
                    const computed = evaluateFormula(stat.formula, current);
                    if (computed !== null) value = computed;
                }
                const displayValue =
                    value === null || value === undefined ? '' : String(value);
                return (
                    <div
                        key={stat.id}
                        className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,2fr)] items-center gap-4"
                    >
                        <div
                            className="flex h-11 items-center justify-center rounded-xl bg-zinc-300 px-4 text-sm font-medium text-zinc-800"
                            title={stat.description}
                        >
                            {stat.name}
                            {isCalculated && (
                                <span className="ml-2 text-xs text-zinc-500">
                                    (по формуле)
                                </span>
                            )}
                        </div>
                        <span className="text-zinc-500">→</span>
                        {isCalculated ? (
                            <span
                                className="h-11 w-full rounded-xl bg-zinc-200 px-4 text-sm text-zinc-900 flex items-center"
                            >
                                {displayValue || '—'}
                            </span>
                        ) : (
                            <input
                                type="number"
                                step="any"
                                inputMode="decimal"
                                placeholder="—"
                                value={displayValue}
                                onChange={(e) => update(stat.name, e.target.value)}
                                className={cn(
                                    'h-11 w-full rounded-xl bg-zinc-200 px-4 text-sm text-zinc-900',
                                    'placeholder:text-zinc-400 outline-none transition',
                                    'focus:bg-zinc-100 focus:ring-2 focus:ring-zinc-400',
                                )}
                            />
                        )}
                    </div>
                );
            })}
        </div>
    );
};
