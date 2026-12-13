import type { StatKit, Stat } from "@/model";
import { EditIcon, TrashIcon } from "@/assets/icon";
import { Button } from "../form";

export const StatKitCard = ({
    kit,
    onUpdate,
    onDelete,
    onDeleteStat,
}: {
    kit: StatKit;
    onUpdate: (kit: StatKit) => void;
    onDelete: (kit: StatKit) => void;
    onDeleteStat: (kit: StatKit, stat: Stat) => void;
}) => {
    const stats = kit.stats ?? [];

    return (
        <article className="group/card relative overflow-hidden rounded-2xl border border-border-hover bg-darkness transition-all duration-300 hover:border-text-secondary/30 hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]">
            <div className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-platinum/5 blur-2xl opacity-0 transition-opacity duration-300 group-hover/card:opacity-100" />

            <header className="relative flex items-center gap-3 border-b border-border-hover/60 px-5 py-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-dark-primary to-darkness border border-border-hover text-platinum">
                    <span className="text-base font-bold">
                        {kit.name.charAt(0).toUpperCase()}
                    </span>
                </div>

                <div className="min-w-0 flex-1">
                    <h3 className="truncate text-base font-semibold tracking-tight text-platinum">
                        {kit.name}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-text-secondary">
                        <span className="rounded-md bg-dark-primary/70 px-1.5 py-0.5 font-mono text-[10px]">
                            #{kit.id}
                        </span>
                        <span className="text-text-secondary/60">·</span>
                        <span>{stats.length} статов</span>
                    </p>
                </div>

                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onUpdate(kit)}
                    aria-label={`Редактировать набор ${kit.name}`}
                    className="h-9 w-9 shrink-0 p-0 text-text-secondary hover:text-platinum"
                >
                    <EditIcon />
                </Button>

                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(kit)}
                    aria-label={`Удалить набор ${kit.name}`}
                    className="h-9 w-9 shrink-0 p-0 text-text-secondary hover:bg-red-500/10 hover:text-red-400"
                >
                    <TrashIcon />
                </Button>
            </header>

            <div className="relative p-2">
                {stats.length === 0 ? (
                    <p className="px-3 py-4 text-center text-xs text-text-secondary italic">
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
                                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-text-secondary/40 transition-colors group-hover/sub:bg-platinum" />
                                    <span className="truncate text-sm text-text-secondary transition-colors group-hover/sub:text-platinum">
                                        {stat.name}
                                    </span>
                                </div>

                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => onDeleteStat(kit, stat)}
                                    aria-label={`Удалить стат ${stat.name}`}
                                    className="h-7 gap-1.5 px-2 text-xs text-text-secondary opacity-0 transition-all duration-200 hover:bg-red-500/10 hover:text-red-400 focus:opacity-100 group-hover/sub:opacity-100"
                                >
                                    <TrashIcon />
                                    <span>Удалить</span>
                                </Button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </article>
    );
};
