import type { Stat, StatKit } from '@/model';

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
        Object.entries(attrs).filter(([, v]) => v !== null && v !== undefined && v !== ('' as any)),
    );
    return JSON.stringify(cleaned);
};

export const buildInitialAttributes = (
    statKit: StatKit | undefined | null,
    raw: string | null | undefined,
): AttributesMap => {
    const existing = parseAttributes(raw);
    const result: AttributesMap = {};
    (statKit?.stats ?? []).forEach((s: Stat) => {
        result[s.name] = existing[s.name] ?? null;
    });
    return result;
};
