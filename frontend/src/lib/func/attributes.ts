import type { Attribute, AttributePattern } from '@/model';

export type AttributesMap = Record<string, number | null>;

export const parseAttributes = (raw: string | null | undefined): AttributesMap => {
    if (!raw) return {};
    try {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            return parsed as AttributesMap;
        }
        return {};
    } catch {
        return {};
    }
};

export const stringifyAttributes = (attrs: AttributesMap): string => {
    const cleaned = Object.fromEntries(
        Object.entries(attrs).filter(
            ([, v]) => v !== undefined && v !== ('' as any),
        ),
    );
    return JSON.stringify(cleaned);
};

export const buildInitialAttributes = (
    attributePattern: AttributePattern | undefined | null,
    raw: string | null | undefined,
): AttributesMap => {
    const existing = parseAttributes(raw);
    const result: AttributesMap = {};
    (attributePattern?.attributes ?? []).forEach((s: Attribute) => {
        result[s.name] = existing[s.name] ?? null;
    });
    return result;
};

/**
 * Вычисляет значение по арифметической формуле, подставляя значения переменных.
 * Формула может содержать имена атрибутов, числа, скобки и операторы + - * /.
 * Возвращает null, если не все переменные заданы или формула некорректна.
 */
export const evaluateFormula = (
    formula: string | null | undefined,
    values: AttributesMap,
): number | null => {
    if (!formula) return null;

    // Извлекаем все имена переменных из формулы
    const varNames = [...formula.matchAll(/[a-zA-Z_][a-zA-Z0-9_]*/g)].map(
        (m) => m[0],
    );

    // Каждая переменная должна быть задана и не null
    for (const v of varNames) {
        if (values[v] === undefined || values[v] === null) return null;
    }

    // Подставляем значения переменных по цельным словам
    let expr = formula;
    for (const v of varNames) {
        expr = expr.replace(new RegExp(`\\b${v}\\b`, 'g'), String(values[v]));
    }

    // Разрешаем только цифры, пробелы, арифметику, скобки и точки
    if (!/^[\d\s+\-*/.()]+$/.test(expr)) return null;

    try {
        const result = new Function('return ' + expr)();
        return Number.isFinite(result) ? Number(result) : null;
    } catch {
        return null;
    }
};
