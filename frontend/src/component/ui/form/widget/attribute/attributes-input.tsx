import * as React from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import type { AttributePattern, Attribute } from '@/model';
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
    className?: string;
    disabled?: boolean;
}

const isCalculatedStat = (attribute: Attribute): boolean => {
    return (attribute.formula ?? '').trim() !== '';
};

export const AttributesInput = ({ name, className, disabled = false, attributePattern }: Props) => {
    const { attributePatterns } = useAttributes();
    const { setValue, getValues, control } = useFormContext<CardFormSchema>();
    const raw = useWatch({ control, name }) as string | undefined;
    // @ts-ignore
    const attributePatternId = useWatch({ control, name: 'attributePatternId' });
    const stats =
        attributePattern?.attributes ??
        attributePatterns?.find((item) => item.id == attributePatternId)?.attributes ??
        [];

    const current = React.useMemo(() => parseAttributes(raw), [raw]);

    const computed = React.useMemo(() => {
        const result: Record<string, number | null> = {};
        for (const attribute of stats) {
            if (isCalculatedStat(attribute)) {
                result[attribute.name] = evaluateFormula(attribute.formula!, current);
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

        for (const attribute of stats) {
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

    if (!stats.length) {
        return (
            <p className={cn('text-sm text-text-muted', className)}>
                У категории нет статов — атрибуты не требуются.
            </p>
        );
    }

    return (
        <div className={cn('overflow-x-auto', className)}>
            <table className="w-full border-separate border-spacing-0 overflow-hidden rounded-md bg-dark-card text-sm">
                <thead>
                    <tr className="bg-dark-muted/60">
                        <th className="w-40 border-b border-white/10 px-3 py-4 text-left text-xs font-semibold uppercase tracking-wide text-text-secondary">
                            Атрибут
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
                                label={attribute.name}
                                description={attribute.description}
                                value={displayValue}
                                onChange={(v) => update(attribute.name, v)}
                                disabled={disabled}
                                isCalculated={isCalculated}
                                formula={attribute.formula}
                            />
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};
