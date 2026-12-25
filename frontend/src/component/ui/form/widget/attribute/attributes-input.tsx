import * as React from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import type { AttributePattern, Attribute, ComplitedAttributePattern } from '@/model';
import type { CardFormSchema } from '@/model';
import { cn } from '@/lib/func';
import {
    evaluateFormula,
    parseAttributes,
    stringifyAttributes,
} from '@/lib/func/attributes';
import { AttributeInput } from './attribute-input';
import { useAttributes } from '@/store';

interface Props {
    name: 'attributes';
    attributePattern?: AttributePattern | null;
    complitedPatterns?: ComplitedAttributePattern[];
    className?: string;
    disabled?: boolean;
}

const isCalculatedStat = (attribute: Attribute): boolean => {
    return (attribute.formula ?? '').trim() !== '';
};

export const AttributesInput = ({
    name,
    className,
    disabled = false,
    attributePattern,
    complitedPatterns = [],
}: Props) => {
    const { attributePatterns } = useAttributes();
    const { setValue, getValues, control } = useFormContext<CardFormSchema>();
    const raw = useWatch({ control, name }) as string | undefined;
    const complitedRaw = useWatch({ control, name: 'complitedAttributePatterns' }) as
        | { id: number; attributePatternId: number; attributes: string }[]
        | undefined;

    // @ts-ignore
    const attributePatternId = useWatch({ control, name: 'attributePatternId' });

    const mainStats =
        attributePattern?.attributes ??
        attributePatterns?.find((item) => item.id == attributePatternId)?.attributes ??
        [];

    const current = React.useMemo(() => parseAttributes(raw), [raw]);

    // --- Основной паттерн: вычисления и синхронизация ---
    const computed = React.useMemo(() => {
        const result: Record<string, number | null> = {};
        for (const attribute of mainStats) {
            if (isCalculatedStat(attribute)) {
                result[attribute.name] = evaluateFormula(attribute.formula!, current);
            }
        }
        return result;
    }, [mainStats, current]);

    const statsKey = React.useMemo(
        () => mainStats.map((s) => s.id).join(','),
        [mainStats],
    );

    React.useEffect(() => {
        if (!mainStats.length) return;
        const parsed = parseAttributes(getValues(name));
        const next = { ...parsed };
        let changed = false;

        for (const attribute of mainStats) {
            if (!isCalculatedStat(attribute)) continue;
            const value = evaluateFormula(attribute.formula!, parsed);
            if (next[attribute.name] !== value) {
                next[attribute.name] = value;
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

    // --- Complited-паттерны: обновление по индексу ---
    const updateComplited = React.useCallback(
        (index: number, key: string, value: string) => {
            const list = getValues('complitedAttributePatterns') ?? [];
            const entry = list[index];
            if (!entry) return;
            const parsed = parseAttributes(entry.attributes);
            const trimmed = value.trim().replace(',', '.');
            if (trimmed === '' || trimmed === '-' || trimmed === '.') {
                parsed[key] = null;
            } else {
                const num = Number(trimmed);
                parsed[key] = Number.isFinite(num) ? num : null;
            }
            setValue(
                `complitedAttributePatterns.${index}.attributes` as any,
                stringifyAttributes(parsed),
                { shouldDirty: true, shouldValidate: true },
            );
        },
        [getValues, setValue],
    );

    // --- Синхронизация вычисляемых complited-атрибутов ---
    React.useEffect(() => {
        if (!complitedPatterns.length) return;
        const list = getValues('complitedAttributePatterns') ?? [];
        let anyChanged = false;
        const nextList = list.map((entry, idx) => {
            const pattern = complitedPatterns.find((p) => p.id === entry.id);
            const stats = pattern?.attributePattern?.attributes ?? [];
            if (!stats.length) return entry;
            const parsed = parseAttributes(entry.attributes);
            const next = { ...parsed };
            let changed = false;
            for (const attribute of stats) {
                if (!isCalculatedStat(attribute)) continue;
                const value = evaluateFormula(attribute.formula!, parsed);
                if (next[attribute.name] !== value) {
                    next[attribute.name] = value;
                    changed = true;
                }
            }
            if (changed) {
                anyChanged = true;
                return { ...entry, attributes: stringifyAttributes(next) };
            }
            return entry;
        });
        if (anyChanged) {
            setValue('complitedAttributePatterns' as any, nextList, {
                shouldDirty: false,
                shouldValidate: false,
            });
        }
    }, [complitedPatterns, complitedRaw, getValues, setValue]);

    const hasMain = mainStats.length > 0;
    const hasComplited = complitedPatterns.length > 0;

    if (!hasMain && !hasComplited) {
        return (
            <p className={cn('text-sm text-text-muted', className)}>
                У категории нет атрибутов — атрибуты не требуются.
            </p>
        );
    }

    return (
        <div className={cn('flex flex-col gap-6', className)}>
            {hasMain && (
                <AttributeTable
                    title="Основные атрибуты"
                    stats={mainStats}
                    current={current}
                    computed={computed}
                    onUpdate={update}
                    disabled={disabled}
                />
            )}

            {complitedPatterns.map((pattern, idx) => {
                const stats = pattern.attributePattern?.attributes ?? [];
                if (!stats.length) return null;
                const entry = complitedRaw?.[idx];
                const parsed = parseAttributes(entry?.attributes);
                const computedC: Record<string, number | null> = {};
                for (const attribute of stats) {
                    if (isCalculatedStat(attribute)) {
                        computedC[attribute.name] = evaluateFormula(
                            attribute.formula!,
                            parsed,
                        );
                    }
                }
                return (
                    <AttributeTable
                        key={pattern.id}
                        title={pattern.attributePattern?.name ?? `Набор #${pattern.id}`}
                        stats={stats}
                        current={parsed}
                        computed={computedC}
                        onUpdate={(key, value) => updateComplited(idx, key, value)}
                        disabled={disabled}
                    />
                );
            })}
        </div>
    );
};

// --- Вынесенная таблица ---
interface AttributeTableProps {
    title?: string;
    stats: Attribute[];
    current: Record<string, number | null>;
    computed: Record<string, number | null>;
    onUpdate: (key: string, value: string) => void;
    disabled?: boolean;
}

const AttributeTable = ({
    title,
    stats,
    current,
    computed,
    onUpdate,
    disabled,
}: AttributeTableProps) => (
    <div className="flex flex-col gap-2">
        {title && (
            <h3 className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
                {title}
            </h3>
        )}
        <div className="overflow-x-auto">
            <table className="w-full border-separate border-spacing-0 overflow-hidden rounded-md bg-dark-card text-sm">
                <thead>
                    <tr className="bg-dark-muted/60">
                        <th className="w-12 border-b border-white/10 px-3 py-4 text-center text-xs font-semibold uppercase tracking-wide text-text-secondary">
                            ID
                        </th>
                        <th className="w-40 border-b border-white/10 px-3 py-4 text-left text-xs font-semibold uppercase tracking-wide text-text-secondary">
                            Атрибут
                        </th>
                        <th className="border-b border-white/10 px-3 py-4 text-left text-xs font-semibold uppercase tracking-wide text-text-secondary">
                            Имя формулы
                        </th>
                        <th className="border-b border-white/10 px-3 py-4 text-center text-xs font-semibold uppercase tracking-wide text-text-secondary">
                            Значение
                        </th>
                        <th className="border-b border-white/10 bg-white/5 px-3 py-4 text-left text-xs font-semibold uppercase tracking-wide text-text-secondary">
                            Формула
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {stats.map((attribute) => {
                        const isCalculated = isCalculatedStat(attribute);
                        const rawValue = current[attribute.name] ?? null;
                        const value = isCalculated ? computed[attribute.name] : rawValue;
                        const displayValue =
                            value === null || value === undefined ? '' : String(value);
                        return (
                            <AttributeInput
                                key={attribute.id}
                                id={`attr-${attribute.id}`}
                                statId={attribute.id}
                                label={attribute.name}
                                formulaName={attribute.formulaname}
                                description={attribute.description}
                                value={displayValue}
                                onChange={(v) => onUpdate(attribute.name, v)}
                                disabled={disabled}
                                isCalculated={isCalculated}
                                formula={attribute.formula}
                            />
                        );
                    })}
                </tbody>
            </table>
        </div>
    </div>
);
