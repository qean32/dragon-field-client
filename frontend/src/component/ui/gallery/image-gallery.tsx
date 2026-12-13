import * as React from 'react';
import { cn, getStaticUrl } from '@/lib/func';

interface Props {
    images: string[];
    className?: string;
}

export const ImageGallery = ({ images, className }: Props) => {
    const [activeIdx, setActiveIdx] = React.useState(0);

    return (
        <div className={cn('flex flex-col gap-3', className)}>
            <div className="relative h-80 max-w-[60vh] w-full overflow-hidden rounded-xl bg-dark-card sm:h-105 min-90:h-85 2xl:h-110">
                <img
                    src={getStaticUrl(images[activeIdx])}
                    alt="Character"
                    className="h-full w-full object-cover transition-opacity duration-300"
                />
            </div>

            {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
                    {images.map((img, idx) => (
                        <button
                            key={idx}
                            onClick={() => setActiveIdx(idx)}
                            className={cn(
                                'relative h-14 w-10 shrink-0 overflow-hidden rounded-md border-2 transition-colors sm:h-16 sm:w-12',
                                activeIdx === idx ? 'border-magic' : 'border-transparent opacity-60 hover:opacity-100',
                            )}
                        >
                            <img src={getStaticUrl(img)} alt="" className="h-full w-full object-cover" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};
