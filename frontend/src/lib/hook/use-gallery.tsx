import React from 'react';
import { useFormContext } from 'react-hook-form';
import { fileValueToPreview } from '@/lib/func';
import type { FileValue } from '@/model';

interface Options {
    name: string;
    max?: number;
    accept?: string;
}

export interface PreviewEntry {
    id: string;
    url: string;
    isObjectUrl: boolean;
    file?: File;
}

let uid = 0;
const nextId = () => `f_${++uid}`;

const isImage = (f: File) => f.type.startsWith('image/');

export const useGallery = ({ name, max = 10, accept = 'image/*' }: Options) => {
    const { watch, setValue } = useFormContext<Record<string, FileValue[] | null | undefined>>();
    const inputRef = React.useRef<HTMLInputElement>(null);

    const raw = watch(name);
    console.log(raw)
    const files = React.useMemo(() => raw ?? [], [raw]);

    const [dragOver, setDragOver] = React.useState(false);
    const dragCounter = React.useRef(0);
    const [removing, setRemoving] = React.useState<Set<string>>(new Set());
    const [error, setError] = React.useState<string | null>(null);

    const ownedUrls = React.useRef<Set<string>>(new Set());
    // Кэш: File -> id/url, чтобы не пересоздавать объектные URL при каждом рендере
    const fileCache = React.useRef<WeakMap<File, PreviewEntry>>(new WeakMap());
    // Кэш для серверных значений (не File): ключ — сам объект FileValue
    const valueCache = React.useRef<Map<FileValue, PreviewEntry>>(new Map());

    const entries = React.useMemo<PreviewEntry[]>(() => {
        return files.map((v) => {
            if (v instanceof File) {
                const cached = fileCache.current.get(v);
                if (cached) return cached;

                const url = fileValueToPreview(v) ?? '';
                const isObjectUrl = url.startsWith('blob:');
                if (isObjectUrl) ownedUrls.current.add(url);
                const entry: PreviewEntry = { id: nextId(), url, isObjectUrl, file: v };
                fileCache.current.set(v, entry);
                return entry;
            }

            const cached = valueCache.current.get(v);
            if (cached) return cached;

            const url = fileValueToPreview(v) ?? '';
            const entry: PreviewEntry = { id: nextId(), url, isObjectUrl: false };
            valueCache.current.set(v, entry);
            return entry;
        });
    }, [files]);
    console.log(entries)

    const previews = React.useMemo(() => entries.map((e) => e.url), [entries]);

    // Чистим object URL, которые больше не используются
    React.useEffect(() => {
        const alive = new Set(entries.map((e) => e.url));
        for (const url of ownedUrls.current) {
            if (!alive.has(url)) {
                URL.revokeObjectURL(url);
                ownedUrls.current.delete(url);
            }
        }
    }, [entries]);

    React.useEffect(() => {
        return () => {
            for (const url of ownedUrls.current) URL.revokeObjectURL(url);
            ownedUrls.current.clear();
            fileCache.current = new WeakMap();
            valueCache.current.clear();
        };
    }, []);

    const applyFiles = React.useCallback(
        (incoming: File[]) => {
            const images = incoming.filter(isImage);
            if (!images.length) return;

            const room = max - files.length;
            if (room <= 0) {
                setError(`Максимум ${max} файлов`);
                return;
            }
            const accepted = images.slice(0, room);
            if (accepted.length < images.length) {
                setError(`Добавлено ${accepted.length} из ${images.length}: максимум ${max}`);
            } else {
                setError(null);
            }
            setValue(name, [...files, ...accepted], {
                shouldValidate: true,
                shouldDirty: true,
            });
        },
        [files, max, name, setValue],
    );

    const handleFiles = React.useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            const list = e.target.files;
            if (!list) return;
            try {
                applyFiles(Array.from(list));
            } finally {
                e.target.value = '';
            }
        },
        [applyFiles],
    );

    const handleDragEnter = React.useCallback((e: React.DragEvent) => {
        e.preventDefault();
        dragCounter.current++;
        setDragOver(true);
    }, []);

    const handleDragLeave = React.useCallback((e: React.DragEvent) => {
        e.preventDefault();
        dragCounter.current = Math.max(0, dragCounter.current - 1);
        if (dragCounter.current === 0) setDragOver(false);
    }, []);

    const handleDragOver = React.useCallback((e: React.DragEvent) => {
        e.preventDefault();
    }, []);

    const handleDrop = React.useCallback(
        (e: React.DragEvent<HTMLElement>) => {
            e.preventDefault();
            dragCounter.current = 0;
            setDragOver(false);
            applyFiles(Array.from(e.dataTransfer.files));
        },
        [applyFiles],
    );

    // Удаление по id (не по url!)
    const remove = React.useCallback(
        (id: string) => {
            const index = entries.findIndex((e) => e.id === id);
            if (index < 0) return;

            setRemoving((prev) => new Set(prev).add(id));
            const next = files.filter((_, i) => i !== index);
            setValue(name, next, { shouldValidate: true, shouldDirty: true });

            requestAnimationFrame(() => {
                setRemoving((prev) => {
                    if (!prev.has(id)) return prev;
                    const copy = new Set(prev);
                    copy.delete(id);
                    return copy;
                });
            });
        },
        [entries, files, name, setValue],
    );

    return {
        files,
        entries,
        previews,
        error,
        inputRef,
        dragOver,
        removing,
        accept,
        handleFiles,
        handleDragEnter,
        handleDragLeave,
        handleDragOver,
        handleDrop,
        remove,
        clearError: () => setError(null),
    };
};
