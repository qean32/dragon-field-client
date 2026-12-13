import { useRef, useState } from "react";
import { cn } from "@/lib/func";
import { useController } from "react-hook-form";

interface Props {
    name: string;
    title?: string;
    className?: string;
    max?: number;
    accept?: string;
}

export const AttachmentInput = ({
    name,
    title,
    className,
    max = 5,
    accept = "*/*",
}: Props) => {
    const { field } = useController({ name });
    const inputRef = useRef<HTMLInputElement>(null);
    const [previews, setPreviews] = useState<{ file: File; url: string; isImage: boolean }[]>([]);

    const files: (File | string)[] = field.value ?? [];

    const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selected = Array.from(e.target.files ?? []);
        if (!selected.length) return;

        const remaining = max - files.length;
        const toAdd = selected.slice(0, remaining);

        const newPreviews = toAdd.map((file) => ({
            file,
            url: URL.createObjectURL(file),
            isImage: file.type.startsWith("image/"),
        }));

        setPreviews((prev) => [...prev, ...newPreviews]);
        field.onChange([...files, ...toAdd]);
        e.target.value = "";
    };

    const handleRemove = (index: number) => {
        setPreviews((prev) => {
            const next = [...prev];
            URL.revokeObjectURL(next[index].url);
            next.splice(index, 1);
            return next;
        });
        field.onChange(files.filter((_, i) => i !== index));
    };

    const isFull = files.length >= max;

    return (
        <div className={cn("flex flex-col gap-2", className)}>
            {title && (
                <label className="text-xs text-smoke-muted">{title}</label>
            )}

            <div className="flex items-center gap-2">
                <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    disabled={isFull}
                    className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 transition-colors",
                        isFull
                            ? "cursor-not-allowed opacity-40"
                            : "hover:border-white/30 hover:bg-white/5",
                    )}
                    title="Прикрепить файлы"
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
                    >
                        <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                    </svg>
                </button>

                <input
                    ref={inputRef}
                    type="file"
                    accept={accept}
                    multiple
                    hidden
                    onChange={handleSelect}
                />

                {files.length > 0 && (
                    <span className="text-xs text-smoke-muted">
                        {files.length} / {max}
                    </span>
                )}
            </div>

            {previews.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {previews.map((p, idx) => (
                        <div
                            key={idx}
                            className="group relative flex items-center gap-2 rounded-lg border border-white/10 bg-dark-card px-2 py-1.5"
                        >
                            {p.isImage ? (
                                <img
                                    src={p.url}
                                    alt={p.file.name}
                                    className="h-8 w-8 rounded object-cover"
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
                                    >
                                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                        <polyline points="14 2 14 8 20 8" />
                                    </svg>
                                </div>
                            )}

                            <span className="max-w-32 truncate text-xs text-smoke">
                                {p.file.name}
                            </span>

                            <button
                                type="button"
                                onClick={() => handleRemove(idx)}
                                className="ml-1 text-smoke-muted transition-colors hover:text-red-400"
                                title="Удалить файл"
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
