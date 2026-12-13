import { useNavigate } from 'react-router-dom';
import { cn, getStaticUrl } from '@/lib/func';
import type { Card as CardModel } from '@/model';

interface Props {
    data: CardModel;
    variant?: 'grid' | 'slider';
    className?: string;
}

const SPARE = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAfP8eVFZ36a-UAn2_4lvtMlNErRUxJCFzUj4guck433nXWKMptf5uavY&s=10';

export const Card = ({ data, variant = 'grid', className }: Props) => {
    const navigate = useNavigate();

    const title = data.name;
    const subtitle = data.subtitle || data.subCategory?.name || data.category?.name;
    const image = data.label || data.gallery?.[0] || SPARE;

    return (
        <button
            type="button"
            onClick={() => navigate(`/card/${data.id}`)}
            className={cn(
                'group flex flex-col cursor-pointer text-left',
                variant === 'grid' && 'w-full',
                variant === 'slider' && 'w-36 shrink-0 snap-start sm:w-40 xl:w-44 2xl:w-48',
                className,
            )}
        >
            <div className="relative mb-2 aspect-2/3 w-full shrink-0 overflow-hidden rounded-xl bg-dark-card">
                {image ? (
                    <img
                        src={getStaticUrl(image)}
                        alt={title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-101"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm text-smoke-muted bg-dark-primary">
                        Нет изображения
                    </div>
                )}
            </div>

            <div className="flex min-h-14 flex-col items-center">
                <h3 className="line-clamp-2 text-sm font-medium leading-tight text-smoke transition-colors group-hover:text-magic-light">
                    {title}
                </h3>
                {subtitle && (
                    <p className="mt-1 line-clamp-1 text-xs text-smoke-muted">
                        {subtitle}
                    </p>
                )}
            </div>
        </button>
    );
};
