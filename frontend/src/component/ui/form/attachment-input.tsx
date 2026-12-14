import * as React from 'react';
import { useController } from 'react-hook-form';
import { cn } from '@/lib/func';

interface Props {
    name: string;
    title?: string;
    className?: string;
    max?: number;
    accept?: string;
    disabled?: boolean;
}

interface PreviewItem {
    key: string;
    url: string;
    name: string;
    isImage: boolean;
    isObjectUrl: boolean;
}

export const AttachmentInput = ({
    name,
    title,
    className,
    max = 5,
    accept = '*/*',
    disabled = false,
}: Props) => {
    const { field, fieldState } = useController({ name });
    const inputRef = React.useRef<HTMLInputElement>(null);
    const id = React.useId();

    const files = React.useMemo<(File | string)[]>(
        () => (Array.isArray(field.value) ? field.value : []),
        [field.value],
    );

    const previews = React.useMemo<PreviewItem[]>(() => {
        return files.map((item) => {
            if (item instanceof File) {
                return {
                    key: `f_${item.name}_${item.size}_${item.lastModified}`,
                    url: URL.createObjectURL(item),
                    name: item.name,
                    isImage: item.type.startsWith('image/'),
                    isObjectUrl: true,
                };
            }
            const name = item.split('/').pop() ?? item;
            return {
                key: `s_${item}`,
                url: item,
                name,
                isImage: /\.(png|jpe?g|gif|webp|svg)$/i.test(item),
                isObjectUrl: false,
            };
        });
    }, [files]);

    React.useEffect(() => {
        return () => {
            for (const p of previews) {
                if (p.isObjectUrl) URL.revokeObjectURL(p.url);
            }
        };
    }, [previews]);

    const handleSelect = React.useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            const selected = Array.from(e.target.files ?? []);
            e.target.value = '';
            if (!selected.length) return;

            const remaining = Math.max(0, max - files.length);
            if (remaining === 0) return;
            const toAdd = selected.slice(0, remaining);

            field.onChange([...files, ...toAdd]);
        },
        [field, files, max],
    );

    const handleRemove = React.useCallback(
        (key: string) => {
            const idx = previews.findIndex((p) => p.key === key);
            if (idx < 0) return;
            field.onChange(files.filter((_, i) => i !== idx));
        },
        [field, files, previews],
    );

    const isFull = files.length >= max;
    const isDisabled = disabled || isFull;

    return (
        <div className={cn('flex flex-col gap-2', className)}>
            {title && (
                <label htmlFor={id} className="text-xs text-smoke-muted">
                    {title}
                </label>
            )}

            <div className="flex items-center gap-2">
                <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    disabled={isDisabled}
                    aria-label="Прикрепить файлы"
                    className={cn(
                        'flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 transition-colors',
                        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-platinum',
                        isDisabled
                            ? 'cursor-not-allowed opacity-40'
                            : 'hover:border-white/30 hover:bg-white/5',
                    )}
                >
                    <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-smoke"
                        aria-hidden="true"
                    >
                        <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                    </svg>
                </button>

                <input
                    ref={inputRef}
                    id={id}
                    type="file"
                    accept={accept}
                    multiple={max > 1}
                    hidden
                    onChange={handleSelect}
                    onBlur={field.onBlur}
                    disabled={isDisabled}
                />

                {files.length > 0 && (
                    <span className="text-xs text-smoke-muted">
                        {files.length} / {max}
                    </span>
                )}
            </div>

            {fieldState.error && (
                <p role="alert" className="text-xs text-red-400">
                    {fieldState.error.message}
                </p>
            )}

            {previews.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {previews.map((p) => (
                        <div
                            key={p.key}
                            className="group relative flex items-center gap-2 rounded-lg border border-white/10 bg-dark-card px-2 py-1.5"
                        >
                            {p.isImage ? (
                                <img
                                    src={p.url}
                                    alt=""
                                    className="h-8 w-8 rounded object-cover"
                                    onError={(e) => {
                                        e.currentTarget.style.display = 'none';
                                    }}
                                />
                            ) : (
                                <div className="flex h-8 w-8 items-center justify-center rounded bg-white/5">
                                    <svg
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="text-smoke-muted"
                                        aria-hidden="true"
                                    >
                                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                        <polyline points="14 2 14 8 20 8" />
                                    </svg>
                                </div>
                            )}

                            <span
                                className="max-w-32 truncate text-xs text-smoke"
                                title={p.name}
                            >
                                {p.name}
                            </span>

                            <button
                                type="button"
                                onClick={() => handleRemove(p.key)}
                                disabled={disabled}
                                aria-label={`Удалить файл ${p.name}`}
                                className="ml-1 text-smoke-muted transition-colors hover:text-red-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-platinum"
                            >
                                <svg
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
