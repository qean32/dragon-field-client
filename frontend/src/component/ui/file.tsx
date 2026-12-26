import { cn, getStaticUrl } from '@/lib/func';
import { FileIcon } from '@/assets/icon';

interface Props {
    url: string;
    className?: string;
    fileName?: string;
}

const IMAGE_EXT_RE = /\.(png|jpe?g|gif|webp|svg|bmp|avif)(\?.*)?$/i;

const isImageUrl = (url: string) =>
    url.startsWith('data:image/') || IMAGE_EXT_RE.test(url);

const getFileName = (url: string): string => {
    try {
        const clean = url.split('?')[0];
        const last = clean.split('/').pop() || '';
        return decodeURIComponent(last) || 'Файл';
    } catch {
        return 'Файл';
    }
};

export const FileLink = ({ url, className, fileName: fileNameProp }: Props) => {
    const fullUrl = getStaticUrl(url);
    const isImage = isImageUrl(url);
    const fileName = fileNameProp ?? getFileName(url);

    if (isImage) {
        return (
            <a
                href={fullUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                    'block w-40 overflow-hidden rounded-lg bg-dark-card',
                    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-platinum',
                    className,
                )}
            >
                <img
                    src={fullUrl}
                    alt={fileName}
                    loading="lazy"
                    decoding="async"
                    className="aspect-4/3 w-full object-cover"
                    onError={(e) => {
                        e.currentTarget.style.display = 'none';
                    }}
                />
            </a>
        );
    }

    return (
        <a
            href={fullUrl}
            target="_blank"
            rel="noopener noreferrer"
            download={fileName}
            className={cn(
                'flex items-center gap-2 rounded-lg border border-white/10 bg-dark-card px-3 py-2 transition-colors hover:border-white/30 hover:bg-white/5',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-platinum',
                className,
            )}
        >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-white/5">
                <FileIcon className="text-smoke-muted" aria-hidden="true" />
            </div>
            <span className="truncate text-sm text-smoke">{fileName}</span>
        </a>
    );
};
