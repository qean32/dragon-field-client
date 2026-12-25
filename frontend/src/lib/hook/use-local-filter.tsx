import * as React from 'react';
import { useDebounce } from './use-debounce';

interface FilterableOption {
    label: string;
}

interface UseFilteredOptionsParams<T extends FilterableOption> {
    options: T[];
    query: string;
    getSearchText?: (option: T) => string;
    normalize?: boolean;
    rank?: boolean;
    debounce?: number;
}

const normalizeText = (s: string): string =>
    s
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/ё/gi, 'е')
        .toLowerCase()
        .trim();

export const useLocalFilter = <T extends FilterableOption>({
    options,
    query,
    getSearchText,
    normalize = true,
    rank = false,
    debounce = 0,
}: UseFilteredOptionsParams<T>) => {
    const debouncedQuery = useDebounce(query, debounce);

    const getSearchTextRef = React.useRef(getSearchText);
    React.useEffect(() => {
        getSearchTextRef.current = getSearchText;
    });

    const getText = React.useCallback(
        (o: T): string => {
            const raw = getSearchTextRef.current?.(o) ?? o.label;
            return typeof raw === 'string' ? raw : '';
        },
        [],
    );

    const filtered = React.useMemo(() => {
        const list = Array.isArray(options) ? options : [];
        const q = normalize
            ? normalizeText(debouncedQuery)
            : debouncedQuery.trim().toLowerCase();
        if (!q) return list;

        const matches = list.filter((o) => {
            const text = normalize
                ? normalizeText(getText(o))
                : getText(o).toLowerCase();
            return text.includes(q);
        });

        if (!rank) return matches;

        return matches
            .map((o) => {
                const text = normalize
                    ? normalizeText(getText(o))
                    : getText(o).toLowerCase();
                const idx = text.indexOf(q);
                const score = idx === 0 ? 0 : idx > 0 ? 1 : 2;
                return { o, score, idx };
            })
            .sort((a, b) => a.score - b.score || a.idx - b.idx)
            .map((x) => x.o);
    }, [options, debouncedQuery, normalize, rank, getText]);

    return {
        filtered,
        isEmpty: filtered.length === 0,
        query: debouncedQuery,
    };
};
