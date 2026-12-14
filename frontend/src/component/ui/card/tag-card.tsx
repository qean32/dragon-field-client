import type { Tag } from '@/model';
import { Button } from '../form';
import { TrashIcon } from '@/assets/icon';

interface Props {
    tag: Tag;
    onDelete: (tag: Tag) => void;
    busy?: boolean;
}

export const TagCard = ({ tag, onDelete, busy = false }: Props) => {
    const initial = tag.name?.trim().charAt(0).toUpperCase() || '?';

    return (
        <article
            className="group/card relative flex items-center gap-3 overflow-hidden rounded-2xl border border-border-hover bg-darkness px-5 py-4 transition-all duration-300 hover:border-text-secondary/30 hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]"
            aria-labelledby={`tag-${tag.id}-title`}
        >
            <div className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-platinum/5 blur-2xl opacity-0 transition-opacity duration-300 group-hover/card:opacity-100" />

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-hover bg-gradient-to-br from-dark-primary to-darkness text-platinum">
                <span className="text-sm font-bold" aria-hidden="true">
                    {initial}
                </span>
            </div>

            <div className="min-w-0 flex-1">
                <h3
                    id={`tag-${tag.id}-title`}
                    className="truncate text-base font-semibold tracking-tight text-platinum"
                >
                    {tag.name}
                </h3>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-text-secondary">
                    <span className="rounded-md bg-dark-primary/70 px-1.5 py-0.5 font-mono text-[10px]">
                        #{tag.id}
                    </span>
                </p>
            </div>

            <Button
                variant="ghost"
                size="sm"
                onClick={() => onDelete(tag)}
                disabled={busy}
                aria-label={`Удалить тег ${tag.name}`}
                className="h-9 w-9 shrink-0 p-0 text-text-secondary opacity-0 transition-opacity duration-200 hover:bg-red-500/10 hover:text-red-400 focus-visible:opacity-100 group-hover/card:opacity-100 motion-reduce:opacity-100 [@media(hover:none)]:opacity-100"
            >
                <TrashIcon aria-hidden="true" />
            </Button>
        </article>
    );
};
