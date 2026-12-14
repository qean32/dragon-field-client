import { useCallback, useState } from 'react';
import Cropper, { type Area } from 'react-easy-crop';
import { Button } from '@/component/ui';
import { getCroppedImg, toast_ } from '@/lib/func';

interface Props {
    src: string;
    onCropped: (file: File) => void;
    onCancel: () => void;
    aspect?: number;
    mimeType?: string;
    quality?: number;
    maxZoom?: number;
}

const DEFAULT_CROP = { x: 0, y: 0 };

export const CropModal = ({
    src,
    onCropped,
    onCancel,
    aspect = 2 / 3,
    mimeType = 'image/png',
    quality,
    maxZoom = 3,
}: Props) => {
    const [crop, setCrop] = useState(DEFAULT_CROP);
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
    const [busy, setBusy] = useState(false);

    const onCropComplete = useCallback((_area: Area, pixels: Area) => {
        setCroppedAreaPixels(pixels);
    }, []);

    const cropHandler = useCallback(async () => {
        if (!croppedAreaPixels || busy) return;
        setBusy(true);

        try {
            const { blob } = await getCroppedImg(src, croppedAreaPixels, {
                mimeType,
                quality,
                asBlob: true,
            });

            if (!blob) {
                toast_('Не удалось получить обрезанное изображение');
                onCancel();
                return;
            }

            const ext = mimeType === 'image/jpeg' ? 'jpg' : mimeType.split('/')[1] ?? 'png';
            const file = new File([blob], `cropped.${ext}`, { type: mimeType });
            onCropped(file);
        } catch (e) {
            console.error('Crop failed:', e);
            toast_('Не удалось обрезать изображение');
            onCancel();
        } finally {
            setBusy(false);
        }
    }, [src, croppedAreaPixels, mimeType, quality, onCropped, onCancel, busy]);

    return (
        <div className="flex flex-col gap-4">
            <div className="relative h-[60vh] min-h-75 w-full overflow-hidden rounded-lg bg-black">
                {src && (
                    <Cropper
                        image={src}
                        crop={crop}
                        zoom={zoom}
                        aspect={aspect}
                        cropShape="rect"
                        maxZoom={maxZoom}
                        onCropChange={setCrop}
                        onZoomChange={setZoom}
                        onCropComplete={onCropComplete}
                    />
                )}
            </div>

            <div className="flex items-center gap-3">
                <label className="flex flex-1 items-center gap-2 text-xs text-text-secondary">
                    <span>Масштаб</span>
                    <input
                        type="range"
                        min={1}
                        max={maxZoom}
                        step={0.01}
                        value={zoom}
                        onChange={(e) => setZoom(Number(e.target.value))}
                        className="flex-1"
                        aria-label="Масштаб изображения"
                    />
                </label>
            </div>

            <div className="flex justify-end gap-2">
                <Button variant="ghost" onClick={onCancel} disabled={busy}>
                    Отмена
                </Button>
                <Button onClick={cropHandler} disabled={!croppedAreaPixels || busy}>
                    {busy ? 'Обрезка…' : 'Обрезать'}
                </Button>
            </div>
        </div>
    );
};
