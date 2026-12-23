import * as React from 'react';
import { cn, getStaticUrl } from '@/lib/func';

interface Props {
    images: string[];
    alt?: string;
    className?: string;
    /** Открывать большое изображение по клику. */
    onImageClick?: (src: string, index: number) => void;
}

const PLACEHOLDER = 'https://images.all4ed.org/wp-content/uploads/2019/07/9x16-dark-placeholder-576x1024.jpg';

export const ImageGallery = ({ images, alt = '', className, onImageClick }: Props) => {
    const [activeIdx, setActiveIdx] = React.useState(0);

    React.useEffect(() => {
        if (activeIdx >= images.length) setActiveIdx(0);
    }, [images.length, activeIdx]);

    if (images.length === 0) {
        return (
            <div className={cn('flex h-80 items-center justify-center rounded-xl bg-dark-card text-sm text-smoke-muted', className)}>
                Нет изображений
            </div>
        );
    }

    const safeIdx = Math.min(activeIdx, images.length - 1);
    const activeSrc = getStaticUrl(images[safeIdx]);

    return (
        <div className={cn('flex flex-col gap-3', className)}>
            <div className="relative h-80 w-full max-w-[60vh] overflow-hidden rounded-xl bg-dark-card sm:h-105 min-[90rem]:h-85 2xl:h-110">
                <img
                    src={activeSrc}
                    alt={alt}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover"
                    onError={(e) => {
                        e.currentTarget.src = PLACEHOLDER;
                    }}
                />
                {onImageClick && (
                    <button
                        type="button"
                        onClick={() => onImageClick(activeSrc, safeIdx)}
                        aria-label="Открыть изображение"
                        className="absolute inset-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-platinum"
                    />
                )}
            </div>

            {images.length > 1 && (
                <div
                    className="flex gap-2 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-width:none"
                    role="tablist"
                    aria-label="Миниатюры"
                >
                    {images.map((img, idx) => (
                        <button
                            key={`${idx}-${img}`}
                            type="button"
                            role="tab"
                            aria-selected={safeIdx === idx}
                            aria-label={`Показать изображение ${idx + 1}`}
                            onClick={() => setActiveIdx(idx)}
                            className={cn(
                                'relative h-14 w-10 shrink-0 overflow-hidden rounded-md border-2 transition-colors sm:h-16 sm:w-12',
                                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-platinum',
                                safeIdx === idx
                                    ? 'border-magic'
                                    : 'border-transparent opacity-60 hover:opacity-100',
                            )}
                        >
                            <img
                                src={getStaticUrl(img)}
                                alt=""
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover"
                                onError={(e) => {
                                    e.currentTarget.src = PLACEHOLDER;
                                }}
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};
