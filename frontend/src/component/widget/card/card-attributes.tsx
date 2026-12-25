import * as React from 'react';
import type { Attribute, AttributePattern, ComplitedAttributePattern } from '@/model';
import { cn } from '@/lib/func';
import {
    evaluateFormula,
    parseAttributes,
} from '@/lib/func/attributes';
import { AttributeInput } from '../../ui/form/widget/attribute/attribute-input';

const isCalculatedStat = (attribute: Attribute): boolean =>
    (attribute.formula ?? '').trim() !== '';

interface TableProps {
    title?: string;
    stats: Attribute[];
    values: Record<string, number | null>;
}

const ReadonlyAttributeTable = ({ title, stats, values }: TableProps) => {
    const computed = React.useMemo(() => {
        const result: Record<string, number | null> = {};
        for (const attribute of stats) {
            if (isCalculatedStat(attribute)) {
                result[attribute.name] = evaluateFormula(attribute.formula!, values);
            }
        }
        return result;
    }, [stats, values]);

    if (!stats.length) return null;

    return (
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
                            <th className="w-12 border-b border-white/10 px-3 py-3 text-center text-xs font-semibold uppercase tracking-wide text-text-secondary">
                                ID
                            </th>
                            <th className="w-40 border-b border-white/10 px-3 py-3 text-left text-xs font-semibold uppercase tracking-wide text-text-secondary">
                                Атрибут
                            </th>
                            <th className="border-b border-white/10 px-3 py-3 text-left text-xs font-semibold uppercase tracking-wide text-text-secondary">
                                Имя формулы
                            </th>
                            <th className="border-b border-white/10 px-3 py-3 text-center text-xs font-semibold uppercase tracking-wide text-text-secondary">
                                Значение
                            </th>
                            <th className="border-b border-white/10 bg-white/5 px-3 py-3 text-left text-xs font-semibold uppercase tracking-wide text-text-secondary">
                                Формула
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {stats.map((attribute) => {
                            const isCalculated = isCalculatedStat(attribute);
                            const raw = values[attribute.name] ?? null;
                            const value = isCalculated ? computed[attribute.name] : raw;
                            const displayValue =
                                value === null || value === undefined ? '' : String(value);
                            return (
                                <AttributeInput
                                    key={attribute.id}
                                    id={`card-attr-${attribute.id}`}
                                    statId={attribute.id}
                                    label={attribute.name}
                                    formulaName={attribute.formulaname}
                                    description={attribute.description}
                                    value={displayValue}
                                    onChange={() => { }}
                                    disabled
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
};

interface Props {
    attributes?: string | null;
    attributePattern?: AttributePattern | null;
    complitedPatterns?: ComplitedAttributePattern[] | null;
    className?: string;
}

export const CardAttributes = ({
    attributes,
    attributePattern,
    complitedPatterns,
    className,
}: Props) => {
    const mainStats = attributePattern?.attributes ?? [];
    const mainValues = React.useMemo(() => parseAttributes(attributes), [attributes]);

    const complited = (complitedPatterns ?? []).filter(
        (p) => (p.attributePattern?.attributes?.length ?? 0) > 0,
    );

    if (!mainStats.length && !complited.length) return null;

    return (
        <div className={cn('flex flex-col gap-6', className)}>
            {mainStats.length > 0 && (
                <ReadonlyAttributeTable
                    title="Атрибуты"
                    stats={mainStats}
                    values={mainValues}
                />
            )}
            {complited.map((p) => (
                <ReadonlyAttributeTable
                    key={p.id}
                    title={p.attributePattern?.name ?? `Набор #${p.id}`}
                    stats={p.attributePattern?.attributes ?? []}
                    values={parseAttributes(p.attributes)}
                />
            ))}
        </div>
    );
};
