import * as React from 'react';
import { cn } from '@/lib/func';

interface Props {
    inputRef: React.RefObject<HTMLInputElement | null>;
    accept: string;
    count: number;
    max: number;
    dragOver: boolean;
    disabled: boolean;
    hasError: boolean;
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
    hasError,
    onDragOver,
    onDragLeave,
    onDrop,
    onPick,
    onChange,
}: Props) => (
    <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={onPick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') onPick();
        }}
        className={cn(
            'group/drop relative flex cursor-pointer flex-col items-center justify-center gap-2 overflow-hidden rounded-xl',
            'border-white/20 border-2 border-dashed p-6 text-center transition-all duration-300',
            dragOver
                ? 'scale-[1.02] border-dragon-magic bg-dragon-magic/10 shadow-[0_0_24px_rgba(139,30,30,0.35)]'
                : 'border-smoke-border bg-dark-primary hover:border-dragon-magic/60',
            hasError && 'border-dragon',
        )}
    >
        <input
            ref={inputRef as React.RefObject<HTMLInputElement>}
            type="file"
            accept={accept}
            multiple
            hidden
            onChange={onChange}
        />

        <span
            className={cn(
                'flex h-10 w-10 items-center justify-center rounded-full bg-dark-card text-dragon-magic transition-transform duration-300',
                dragOver ? 'scale-110 rotate-90' : 'group-hover/drop:scale-101',
            )}
        >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
            </svg>
        </span>

        <span className="text-sm font-medium text-smoke transition-colors group-hover/drop:text-dragon-magic">
            Перетащите картинки или нажмите
        </span>
        <span className="text-smoke-muted text-lg group-hover/drop:text-dragon-magic">{count}/{max}</span>
    </div>
);
