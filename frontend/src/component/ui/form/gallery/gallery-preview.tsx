import { cn, getStaticUrl } from '@/lib/func';

interface Props {
    previews: string[];
    removing: Set<string>;
    onRemove: (url: string) => void;
    disabled?: boolean;
}

export const GalleryPreview = ({ previews, removing, onRemove, disabled = false }: Props) => {
    if (previews.length === 0) return null;

    return (
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5 2xl:grid-cols-6">
            {previews.map((url, idx) => {
                const isRemoving = removing.has(url);
                return (
                    <div
                        key={url}
                        className={cn(
                            'group relative aspect-[4/3] overflow-hidden rounded-lg bg-dark-card',
                            'animate-[fadeIn_0.25s_ease-out]',
                            isRemoving && 'animate-[fadeOut_0.2s_ease-in_forwards]',
                        )}
                    >
                        <img
                            src={getStaticUrl(url)}
                            alt=""
                            loading="lazy"
                            draggable={false}
                            className={cn(
                                'h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]',
                                isRemoving && 'scale-95 opacity-0 transition-all duration-200',
                            )}
                            onError={(e) => {
                                e.currentTarget.style.display = 'none';
                            }}
                        />
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                onRemove(url);
                            }}
                            disabled={disabled}
                            aria-label={`Удалить фото ${idx + 1}`}
                            className={cn(
                                'absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-white',
                                'opacity-0 transition-all duration-200',
                                'hover:scale-110 hover:bg-dragon',
                                'focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-platinum',
                                'group-hover:opacity-100 motion-reduce:opacity-100 [@media(hover:none)]:opacity-100',
                                disabled && 'cursor-not-allowed',
                            )}
                        >
                            <svg
                                width="12"
                                height="12"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M18 6L6 18M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                );
            })}
        </div>
    );
};
