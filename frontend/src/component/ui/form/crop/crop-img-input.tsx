import React from 'react';
import { useFormContext } from 'react-hook-form';
import { useModal } from '@/store';
import { CropModal } from './crop-modal';
import { blobFile, cn, fileValueToPreview, getStaticUrl } from '@/lib/func';
import type { FileValue } from '@/model';

interface Props {
    className?: string;
    labelClass?: string;
    name: string;
    defaultValue?: string;
    originalName?: string;
    aspect?: number;
}

export const CropImgInput: React.FC<Props> = ({
    className,
    labelClass,
    name,
    aspect = 2 / 3,
    defaultValue,
    originalName,
}) => {
    const { setValue, watch } = useFormContext();
    const value = watch(name) as FileValue | null | undefined;
    const { open, close } = useModal();
    const id = React.useId();

    const previewUrl = React.useMemo(() => fileValueToPreview(value), [value]);

    React.useEffect(() => {
        return () => {
            if (value instanceof File && previewUrl) URL.revokeObjectURL(previewUrl);
        };
    }, [value, previewUrl]);

    const changeHandler = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const f = e.target.files?.[0];
        if (!f) return;

        const dataUrl = await blobFile(f);
        e.target.value = '';

        open(CropModal, {
            blob: dataUrl,
            aspect,
            onCropped: (cropped) => {
                setValue(name, cropped, { shouldValidate: true, shouldDirty: true });
                if (originalName) setValue(originalName, f, { shouldDirty: true });
                close();
            },
            onCancel: close,
        });
    };

    const preview = previewUrl ?? defaultValue;

    return (
        <div className={cn('w-fit pt-2', className)}>
            <label
                htmlFor={id}
                style={{ aspectRatio: aspect }}
                className={cn(
                    'group relative flex w-60 cursor-pointer overflow-hidden rounded-xl bg-dark-card transition-all duration-200',
                    'hover:ring-dragon-magic/60',
                    labelClass,
                )}
            >
                {preview ? (
                    <img
                        src={getStaticUrl(preview)}
                        alt=""
                        style={{ aspectRatio: aspect }}
                        className="object-cover transition-transform duration-300 group-hover:scale-101"
                    />
                ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-smoke-muted">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="3" width="18" height="18" rx="2" />
                            <circle cx="9" cy="9" r="2" />
                            <path d="M21 15l-5-5L5 21" />
                        </svg>
                        <span className="text-xs">Загрузить</span>
                    </div>
                )}

                {preview && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <span className="rounded-md bg-dark-card/80 px-3 py-1.5 text-xs font-medium text-smoke">
                            Изменить
                        </span>
                    </div>
                )}
            </label>

            <input
                accept="image/png, image/jpeg, image/jpg, image/webp, image/svg+xml"
                type="file"
                id={id}
                className="hidden"
                onChange={changeHandler}
            />
        </div>
    );
};
