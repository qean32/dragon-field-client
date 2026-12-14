const getRadianAngle = (degree: number): number => (degree * Math.PI) / 180;

interface LoadImageOptions {
    crossOrigin?: string;
    signal?: AbortSignal;
    timeoutMs?: number;
}

function loadImage(src: string, options: LoadImageOptions = {}): Promise<HTMLImageElement> {
    const { crossOrigin, signal, timeoutMs = 30_000 } = options;

    return new Promise((resolve, reject) => {
        if (signal?.aborted) {
            reject(new DOMException('Aborted', 'AbortError'));
            return;
        }

        const img = new Image();
        if (crossOrigin) img.crossOrigin = crossOrigin;

        let timer: ReturnType<typeof setTimeout> | undefined;

        const cleanup = () => {
            if (timer) clearTimeout(timer);
            img.onload = null;
            img.onerror = null;
            signal?.removeEventListener('abort', onAbort);
        };

        const onAbort = () => {
            img.src = '';
            cleanup();
            reject(new DOMException('Aborted', 'AbortError'));
        };

        img.onload = async () => {
            try {
                await img.decode();
            } catch {
                // ignore
            }
            cleanup();
            resolve(img);
        };

        img.onerror = () => {
            cleanup();
            reject(new Error(`Failed to load image: ${src}`));
        };

        timer = setTimeout(() => {
            img.src = '';
            cleanup();
            reject(new Error(`Image load timeout (${timeoutMs}ms): ${src}`));
        }, timeoutMs);

        signal?.addEventListener('abort', onAbort, { once: true });
        img.src = src;
    });
}

export interface CropArea {
    x: number;
    y: number;
    width: number;
    height: number;
}

export interface GetCroppedImgOptions {
    rotation?: number;
    mimeType?: string;
    quality?: number;
    asBlob?: boolean;
    signal?: AbortSignal;
    crossOrigin?: string | null;
}

export interface CropResult {
    url?: string;
    blob?: Blob;
    revoke: () => void;
}

export async function getCroppedImg(
    imageSrc: string,
    crop: CropArea,
    options: GetCroppedImgOptions = {},
): Promise<CropResult> {
    const {
        rotation = 0,
        mimeType = 'image/png',
        quality,
        asBlob = false,
        signal,
        crossOrigin = 'anonymous',
    } = options;

    if (
        !Number.isFinite(crop.width) ||
        !Number.isFinite(crop.height) ||
        crop.width <= 0 ||
        crop.height <= 0
    ) {
        throw new RangeError(`Invalid crop size: ${crop.width}×${crop.height}`);
    }

    const image = await loadImage(imageSrc, { signal, crossOrigin: crossOrigin ?? undefined });

    const outW = Math.max(1, Math.round(crop.width));
    const outH = Math.max(1, Math.round(crop.height));

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Failed to get 2d context');

    ctx.save();
    const cx = outW / 2;
    const cy = outH / 2;
    ctx.translate(cx, cy);
    ctx.rotate(getRadianAngle(rotation));
    ctx.translate(-cx, -cy);
    ctx.drawImage(image, crop.x, crop.y, crop.width, crop.height, 0, 0, outW, outH);
    ctx.restore();

    image.src = '';

    const blob = await canvasToBlob(canvas, mimeType, quality, signal);

    if (asBlob) {
        return { blob, revoke: () => { } };
    }

    const url = URL.createObjectURL(blob);
    return { url, blob, revoke: () => URL.revokeObjectURL(url) };
}

function canvasToBlob(
    canvas: HTMLCanvasElement,
    mimeType: string,
    quality: number | undefined,
    signal?: AbortSignal,
): Promise<Blob> {
    return new Promise((resolve, reject) => {
        if (signal?.aborted) {
            reject(new DOMException('Aborted', 'AbortError'));
            return;
        }
        canvas.toBlob(
            (blob) => {
                if (blob) resolve(blob);
                else reject(new Error(`canvas.toBlob failed for ${mimeType}`));
            },
            mimeType,
            quality,
        );
    });
}
