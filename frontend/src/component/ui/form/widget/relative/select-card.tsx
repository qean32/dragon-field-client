import { getStaticUrl, cn } from '@/lib/func';
import type { Card as CardModel } from '@/model';

interface Props {
    data: CardModel;
    selected?: boolean;
    onToggle?: (card: CardModel) => void;
    className?: string;
}

export const SelectCard = ({ data, selected = false, onToggle, className }: Props) => {
    const title = data.name?.trim() || 'Без названия';
    const subtitle =
        data.subtitle?.trim() ||
        data.subCategory?.name ||
        data.category?.name ||
        undefined;

    const rawImage = data.label || data.gallery?.find(Boolean) || null;
    const image = rawImage ? getStaticUrl(rawImage) : null;

    return (
        <button
            type="button"
            onClick={() => onToggle?.(data)}
            aria-pressed={selected}
            className={cn(
                'group relative flex w-full flex-col overflow-hidden rounded-xl border text-left transition-colors',
                selected
                    ? 'border-dragon bg-dragon/10'
                    : 'border-transparent bg-dark-card hover:border-dragon/40',
                className,
            )}
        >
            <div className="relative aspect-2/3 w-full overflow-hidden bg-dark-primary">
                {image ? (
                    <img
                        src={image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center text-xs text-smoke-muted">
                        Нет изображения
                    </div>
                )}

                <span
                    className={cn(
                        'absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-md border text-[10px] font-bold',
                        selected
                            ? 'border-dragon bg-dragon text-darkness'
                            : 'border-white/30 bg-black/40 text-transparent',
                    )}
                    aria-hidden="true"
                >
                    ✓
                </span>
            </div>

            <div className="flex min-h-14 flex-col px-2 py-1.5">
                <span className="line-clamp-2 text-xs font-medium leading-tight text-smoke">
                    {title}
                </span>
                {subtitle && (
                    <span className="mt-0.5 line-clamp-1 text-[11px] text-smoke-muted">
                        {subtitle}
                    </span>
                )}
            </div>
        </button>
    );
};
