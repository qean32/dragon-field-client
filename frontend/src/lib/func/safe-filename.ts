export const toSafeFilename = (name: string, fallback = 'data'): string => {
    return (
        name
            .trim()
            .toLowerCase()
            .replace(/[^a-zа-я0-9]+/gi, '-')
            .replace(/^-+|-+$/g, '') || fallback
    );
};
