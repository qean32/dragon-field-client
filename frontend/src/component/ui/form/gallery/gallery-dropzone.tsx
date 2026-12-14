import * as React from 'react';
import { cn } from '@/lib/func';

interface Props {
    inputRef: React.RefObject<HTMLInputElement>;
    accept: string;
    count: number;
    max: number;
    dragOver: boolean;
    reading?: boolean;
    hasError: boolean;
    disabled?: boolean;
    describedBy?: string;
    labelledBy?: string;
    onDragEnter: (e: React.DragEvent<HTMLDivElement>) => void;
    onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
    onDragLeave: (e: React.DragEvent<HTMLDivElement>) => void;
    onDrop: (e: React.DragEvent<HTMLDivElement>) => void;
    onPick: () => void;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const GalleryDropzone = ({
    inputRef,
    accept,
    count,
    max,
    dragOver,
    reading,
    hasError,
    disabled = false,
    describedBy,
    labelledBy,
    onDragEnter,
    onDragOver,
    onDragLeave,
    onDrop,
    onPick,
    onChange,
}: Props) => {
    const isFull = count >= max;
    const isDisabled = disabled || reading || isFull;

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (isDisabled) return;
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onPick();
        }
    };

    const handleClick = () => {
        if (isDisabled) return;
        onPick();
    };

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        if (isDisabled) return;
        onDragEnter(e);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        if (isDisabled) return;
        onDragOver(e);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        if (isDisabled) return;
        onDrop(e);
    };

    return (
        <div
            onDragEnter={handleDragEnter}
            onDragOver={handleDragOver}
            onDragLeave={onDragLeave}
            onDrop={handleDrop}
            onClick={handleClick}
            onKeyDown={handleKeyDown}
            role="button"
            tabIndex={isDisabled ? -1 : 0}
            aria-label={
                isFull
                    ? `Достигнут лимит: ${max} изображений`
                    : 'Загрузить изображения'
            }
            aria-busy={reading}
            aria-invalid={hasError || undefined}
            aria-disabled={isDisabled || undefined}
            aria-describedby={describedBy || undefined}
            aria-labelledby={labelledBy || undefined}
            className={cn(
                'group/drop relative flex cursor-pointer flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border-2 border-dashed p-6 text-center transition-all duration-300',
                dragOver
                    ? 'scale-[1.02] border-dragon-magic bg-dragon-magic/10 shadow-[0_0_24px_rgba(139,30,30,0.35)]'
                    : 'border-smoke-border bg-dark-primary hover:border-dragon-magic/60 hover:bg-dark-hover',
                hasError && 'border-dragon',
                reading && 'animate-pulse',
                isDisabled && 'cursor-not-allowed opacity-60',
            )}
        >
            <input
                ref={inputRef as React.RefObject<HTMLInputElement>}
                type="file"
                accept={accept}
                multiple={max > 1}
                hidden
                onChange={onChange}
                disabled={isDisabled}
            />

            <span
                aria-hidden="true"
                className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-full bg-dark-card text-dragon-magic transition-transform duration-300',
                    dragOver ? 'scale-110 rotate-90' : 'group-hover/drop:scale-[1.01]',
                )}
            >
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M12 5v14M5 12h14" />
                </svg>
            </span>

            <span className="text-sm font-medium text-smoke transition-colors group-hover/drop:text-dragon-magic">
                {reading
                    ? 'Обработка...'
                    : isFull
                        ? 'Лимит достигнут'
                        : 'Перетащите картинки или нажмите'}
            </span>

            <span
                className="text-smoke-muted text-lg group-hover/drop:text-dragon-magic"
                aria-label={`Загружено ${count} из ${max}`}
            >
                {count}/{max}
            </span>
        </div>
    );
};
