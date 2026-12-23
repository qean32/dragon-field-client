import { Link } from 'react-router-dom';
import { cn, getStaticUrl } from '@/lib/func';
import type { Card as CardModel } from '@/model';

interface Props {
    data: CardModel;
    variant?: 'grid' | 'slider';
    className?: string;
    priority?: boolean;
}

const PLACEHOLDER = 'https://images.all4ed.org/wp-content/uploads/2019/07/9x16-dark-placeholder-576x1024.jpg';

export const Card = ({ data, variant = 'grid', className, priority = false }: Props) => {
    const title = data.name;
    const subtitle = data.subtitle || data.subCategory?.name || data.category?.name;
    const rawImage = data.label || data.gallery?.[0] || null;
    const image = rawImage ? getStaticUrl(rawImage) : null;

    return (
        <Link
            to={`/card/${data.id}`}
            className={cn(
                'group flex flex-col cursor-pointer text-left',
                variant === 'grid' && 'w-full',
                variant === 'slider' && 'w-36 shrink-0 snap-start sm:w-40 xl:w-44 2xl:w-48',
                className,
            )}
            aria-label={title || undefined}
        >
            <div className="relative mb-2 aspect-2/3 w-full shrink-0 overflow-hidden rounded-xl bg-dark-card">
                {image ? (
                    <img
                        src={image}
                        alt=""
                        loading={priority ? 'eager' : 'lazy'}
                        fetchPriority={priority ? 'high' : 'auto'}
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
                        onError={(e) => {
                            e.currentTarget.src = PLACEHOLDER;
                        }}
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm text-smoke-muted bg-dark-primary">
                        Нет изображения
                    </div>
                )}
            </div>

            <div className="flex min-h-14 flex-col items-start">
                <h3 className="line-clamp-2 text-sm font-medium leading-tight text-smoke transition-colors group-hover:text-magic-light">
                    {title}
                </h3>
                {subtitle && (
                    <p className="mt-1 line-clamp-1 text-xs text-smoke-muted">
                        {subtitle}
                    </p>
                )}
            </div>
        </Link>
    );
};
