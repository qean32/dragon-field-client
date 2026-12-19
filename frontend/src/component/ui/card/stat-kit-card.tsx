import type { StatKit, Stat } from '@/model';
import { EditIcon, TrashIcon } from '@/assets/icon';
import { Button } from '../form';

interface Props {
    kit: StatKit;
    onUpdate: (kit: StatKit) => void;
    onDelete: (kit: StatKit) => void;
    onUpdateStat: (kit: StatKit, stat: Stat) => void;
    onDeleteStat: (kit: StatKit, stat: Stat) => void;
    busy?: boolean;
}

export const StatKitCard = ({
    kit,
    onUpdate,
    onDelete,
    onUpdateStat,
    onDeleteStat,
    busy = false,
}: Props) => {
    const stats = kit.stats ?? [];
    const initial = kit.name?.trim().charAt(0).toUpperCase() || '?';

    return (
        <article
            className="group/card relative overflow-hidden rounded-2xl border border-border-hover bg-darkness transition-all duration-300 hover:border-text-secondary/30 hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]"
            aria-labelledby={`statkit-${kit.id}-title`}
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
                        id={`statkit-${kit.id}-title`}
                        className="truncate text-base font-semibold tracking-tight text-platinum"
                    >
                        {kit.name}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-text-secondary">
                        <span className="rounded-md bg-dark-primary/70 px-1.5 py-0.5 font-mono text-[10px]">
                            #{kit.id}
                        </span>
                        <span className="text-text-secondary/60" aria-hidden="true">·</span>
                        <span>
                            {stats.length}{' '}
                            {pluralize(stats.length, 'стат', 'стата', 'статов')}
                        </span>
                    </p>
                </div>

                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onUpdate(kit)}
                    disabled={busy}
                    aria-label={`Редактировать набор ${kit.name}`}
                    className="h-9 w-9 shrink-0 p-0 text-text-secondary hover:text-platinum"
                >
                    <EditIcon aria-hidden="true" />
                </Button>

                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(kit)}
                    disabled={busy}
                    aria-label={`Удалить набор ${kit.name}`}
                    className="h-9 w-9 shrink-0 p-0 text-text-secondary hover:bg-red-500/10 hover:text-red-400"
                >
                    <TrashIcon aria-hidden="true" />
                </Button>
            </header>

            <div className="relative p-2">
                {stats.length === 0 ? (
                    <p className="px-3 py-4 text-center text-xs italic text-text-secondary">
                        Нет статов
                    </p>
                ) : (
                    <ul className="space-y-0.5">
                        {stats.map((stat) => (
                            <li
                                key={stat.id}
                                className="group/sub flex items-center justify-between gap-2 rounded-lg px-3 py-2 transition-colors hover:bg-dark-primary/60"
                            >
                                <div className="flex min-w-0 items-center gap-2">
                                    <span
                                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-text-secondary/40 transition-colors group-hover/sub:bg-platinum"
                                        aria-hidden="true"
                                    />
                                    <span className="truncate text-sm text-text-secondary transition-colors group-hover/sub:text-platinum">
                                        {stat.name}
                                    </span>
                                </div>

                                <div className="flex items-center gap-1 opacity-0 transition-all duration-200 focus-within:opacity-100 group-hover/sub:opacity-100 motion-reduce:opacity-100 [@media(hover:none)]:opacity-100">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => onUpdateStat(kit, stat)}
                                        disabled={busy}
                                        aria-label={`Редактировать стат ${stat.name}`}
                                        className="h-7 gap-1.5 px-2 text-xs text-text-secondary hover:text-platinum"
                                    >
                                        <EditIcon aria-hidden="true" />
                                    </Button>

                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => onDeleteStat(kit, stat)}
                                        disabled={busy}
                                        aria-label={`Удалить стат ${stat.name}`}
                                        className="h-7 gap-1.5 px-2 text-xs text-text-secondary hover:bg-red-500/10 hover:text-red-400"
                                    >
                                        <TrashIcon aria-hidden="true" />
                                    </Button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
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
