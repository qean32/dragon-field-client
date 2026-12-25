import { EditIcon, TrashIcon } from '@/assets/icon';
import type { Category, SubCategory } from '@/model';
import { Button } from '../form';

interface Props {
    category: Category;
    onUpdateCategory: (category: Category) => void;
    onDeleteCategory: (category: Category) => void;
    onUpdateSub: (category: Category, sub: SubCategory) => void;
    onDeleteSub: (category: Category, sub: SubCategory) => void;
    onCreateSub: (category: Category) => void;
    busy?: boolean;
}

export const CategoryCard = ({
    category,
    onUpdateCategory,
    onDeleteCategory,
    onUpdateSub,
    onDeleteSub,
    onCreateSub,
    busy = false,
}: Props) => {
    const subs = category.subCategories ?? [];

    return (
        <article className="group/card relative overflow-hidden rounded-2xl border border-border-hover bg-darkness transition-all duration-300 hover:border-text-secondary/30 hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]">
            <div className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-platinum/5 blur-2xl opacity-0 transition-opacity duration-300 group-hover/card:opacity-100" />

            <header className="relative flex items-center gap-3 border-b border-border-hover/60 px-5 py-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-hover bg-linear-to-br from-dark-primary to-darkness text-platinum">
                    {category.name[0]}
                </div>

                <div className="min-w-0 flex-1">
                    <h3 className="truncate text-base font-semibold tracking-tight text-platinum">
                        {category.name}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-text-secondary">
                        <span className="rounded-md bg-dark-primary/70 px-1.5 py-0.5 font-mono text-[10px]">
                            #{category.id}
                        </span>
                        <span className="text-text-secondary/60">·</span>
                        <span>
                            {subs.length}{' '}
                            {pluralize(subs.length, 'подкатегория', 'подкатегории', 'подкатегорий')}
                        </span>
                    </p>
                </div>

                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onUpdateCategory(category)}
                    disabled={busy}
                    aria-label={`Редактировать категорию ${category.name}`}
                    className="h-9 w-9 shrink-0 p-0 text-text-secondary hover:bg-platinum/10 hover:text-platinum"
                >
                    <EditIcon />
                </Button>

                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDeleteCategory(category)}
                    disabled={busy}
                    aria-label={`Удалить категорию ${category.name}`}
                    className="h-9 w-9 shrink-0 p-0 text-text-secondary hover:bg-red-500/10 hover:text-red-400"
                >
                    <TrashIcon />
                </Button>

                <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onCreateSub(category)}
                    disabled={busy}
                    aria-label={`Создать подкатегорию в ${category.name}`}
                    className="h-9 shrink-0 gap-1.5"
                >
                    <span className="hidden sm:inline">Добавить</span>
                </Button>
            </header>

            <div className="relative p-2">
                {subs.length === 0 ? (
                    <p className="px-3 py-4 text-center text-xs italic text-text-secondary">
                        Нет подкатегорий
                    </p>
                ) : (
                    <ul className="space-y-0.5">
                        {subs.map((sub) => (
                            <li
                                key={sub.id}
                                className="group/sub flex items-center justify-between gap-2 rounded-lg px-3 py-2 transition-colors hover:bg-dark-primary/60"
                            >
                                <div className="flex min-w-0 items-center gap-2">
                                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-text-secondary/40 transition-colors group-hover/sub:bg-platinum" />
                                    <span className="truncate text-sm text-text-secondary transition-colors group-hover/sub:text-platinum">
                                        {sub.name}
                                    </span>
                                </div>

                                <div className="flex items-center gap-1 opacity-0 transition-all duration-200 focus-within:opacity-100 group-hover/sub:opacity-100 motion-reduce:opacity-100 [@media(hover:none)]:opacity-100">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => onUpdateSub(category, sub)}
                                        disabled={busy}
                                        aria-label={`Редактировать подкатегорию ${sub.name}`}
                                        className="flex h-7 items-center justify-center p-0 text-text-secondary hover:bg-platinum/10 hover:text-platinum"
                                    >
                                        <EditIcon />
                                    </Button>

                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => onDeleteSub(category, sub)}
                                        disabled={busy}
                                        aria-label={`Удалить подкатегорию ${sub.name}`}
                                        className="flex h-7 items-center gap-1.5 px-2 text-xs leading-none text-text-secondary hover:bg-red-500/10 hover:text-red-400"
                                    >
                                        <span>Удалить</span>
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
