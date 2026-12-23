import { cn } from '@/lib/func';

const IMAGES = Array.from(
    { length: 8 },
    (_, i) => `https://raw.githubusercontent.com/qean32/RebornPhoenix/refs/heads/main/public/img/carousel-item-4.jpg`,
);

interface Props {
    className?: string;
    images?: string[];
}

export const Carousel = ({ className, images = IMAGES }: Props) => (
    <div
        aria-hidden="true"
        className={cn('overflow-hidden', className)}
    >
        <div className="carousel w-[200%] bg-dark py-4 motion-reduce:animate-none">
            {[0, 1].map((row) => (
                <div
                    key={row}
                    className="flex h-28 w-full shrink-0 items-center gap-3 px-3 sm:h-36 sm:gap-4 sm:px-4"
                >
                    {images.map((src, i) => (
                        <img
                            key={`${row}-${i}`}
                            src={src}
                            alt=""
                            loading={row === 0 ? 'eager' : 'lazy'}
                            decoding="async"
                            className="h-full w-40 shrink-0 rounded-sm bg-border-hover object-cover sm:w-52 lg:w-64"
                        />
                    ))}
                </div>
            ))}
        </div>
    </div>
);
