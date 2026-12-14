import * as React from 'react';
import { cn } from '@/lib/func';
import { useGallery } from '@/lib/hook';
import { GalleryDropzone } from './gallery-dropzone';
import { GalleryPreview } from './gallery-preview';
import { Title } from '@/component/ui/title';

interface Props {
    name: string;
    title?: string;
    className?: string;
    max?: number;
    accept?: string;
    disabled?: boolean;
    onChange?: (files: File[]) => void;
}

export const GalleryInput: React.FC<Props> = ({
    name,
    title = 'Галерея',
    className,
    max = 10,
    accept = 'image/*',
    disabled = false,
    onChange,
}) => {
    const {
        files,
        previews,
        error,
        inputRef,
        dragOver,
        removing,
        reading,
        handleFiles,
        handleDrop,
        handleDragEnter,
        handleDragLeave,
        handleDragOver,
        remove,
        clearError,
    } = useGallery({ name, max, accept, onChange, disabled });

    const errorId = React.useId();
    const titleId = React.useId();

    return (
        <div className={cn('flex flex-col gap-3', className)}>
            {title && (
                <Title size="xs" id={titleId}>
                    {title}
                </Title>
            )}

            <GalleryDropzone
                inputRef={inputRef}
                accept={accept}
                count={files.length}
                max={max}
                dragOver={dragOver}
                reading={reading}
                hasError={!!error}
                disabled={disabled}
                describedBy={error ? errorId : undefined}
                labelledBy={title ? titleId : undefined}
                onDragEnter={handleDragEnter}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onPick={() => inputRef.current?.click()}
                onChange={handleFiles}
            />

            <GalleryPreview
                previews={previews}
                removing={removing}
                onRemove={remove}
                disabled={disabled}
            />

            <p
                id={errorId}
                role={error ? 'alert' : undefined}
                className="min-h-5 text-xs text-dragon transition-colors"
            >
                {error ?? '\u00A0'}
            </p>
        </div>
    );
};
