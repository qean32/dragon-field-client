import type { ComplitedAttributePattern } from '@/model';
import { EditIcon, TrashIcon } from '@/assets/icon';
import { Button } from '../form';

interface Props {
    pattern: ComplitedAttributePattern;
    onUpdate: (pattern: ComplitedAttributePattern) => void;
    onDelete: (pattern: ComplitedAttributePattern) => void;
    busy?: boolean;
}

export const ComplitedPatternCard = ({
    pattern,
    onUpdate,
    onDelete,
    busy = false,
}: Props) => {
    const initial = pattern.attributePattern?.name?.trim().charAt(0).toUpperCase() || '?';
    const attributesCount = pattern.attributePattern?.attributes?.length ?? 0;

    return (
        <article
            className="group/card relative overflow-hidden rounded-2xl border border-border-hover bg-darkness transition-all duration-300 hover:border-text-secondary/30 hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]"
            aria-labelledby={`complited-${pattern.id}-title`}
        >
            <div className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-platinum/5 blur-2xl opacity-0 transition-opacity duration-300 group-hover/card:opacity-100" />

            <header className="relative flex items-center gap-3 border-b border-border-hover/60 px-5 py-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-hover bg-linear-to-br from-dark-primary to-darkness text-platinum">
                    <span className="text-base font-bold" aria-hidden="true">
                        {initial}
                    </span>
                </div>

                <div className="min-w-0 flex-1">
                    <h3
                        id={`complited-${pattern.id}-title`}
                        className="truncate text-base font-semibold tracking-tight text-platinum"
                    >
                        {pattern.attributePattern?.name ?? `Набор #${pattern.id}`}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-text-secondary">
                        <span className="rounded-md bg-dark-primary/70 px-1.5 py-0.5 font-mono text-[10px]">
                            #{pattern.id}
                        </span>
                        <span className="text-text-secondary/60" aria-hidden="true">·</span>
                        <span>
                            {attributesCount}{' '}
                            {pluralize(attributesCount, 'атрибут', 'атрибута', 'атрибутов')}
                        </span>
                    </p>
                </div>

                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onUpdate(pattern)}
                    disabled={busy}
                    aria-label={`Редактировать заполненный набор #${pattern.id}`}
                    className="h-9 w-9 shrink-0 p-0 text-text-secondary hover:text-platinum"
                >
                    <EditIcon aria-hidden="true" />
                </Button>

                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(pattern)}
                    disabled={busy}
                    aria-label={`Удалить заполненный набор #${pattern.id}`}
                    className="h-9 w-9 shrink-0 p-0 text-text-secondary hover:bg-red-500/10 hover:text-red-400"
                >
                    <TrashIcon aria-hidden="true" />
                </Button>
            </header>

            <div className="relative p-4">
                <pre className="overflow-x-auto rounded-lg bg-dark-primary/50 p-3 text-xs text-text-secondary">
                    {pattern.attributes || '{}'}
                </pre>
            </div>
        </article>
    );
};

function pluralize(n: number, one: string, few: string, many: string): string {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
    return many;
}
