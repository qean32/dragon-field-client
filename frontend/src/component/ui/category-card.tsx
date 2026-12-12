import { LogoIcon, TrashIcon } from "@/assets/icon";
import type { Category, SubCategory } from "@/model";
import { Button } from "./form";

export const CategoryCard = ({
    category,
    onDeleteCategory,
    onDeleteSub,
    onCreateSub,
}: {
    category: Category;
    onDeleteCategory: (category: Category) => void;
    onDeleteSub: (category: Category, sub: SubCategory) => void;
    onCreateSub: (category: Category) => void;
}) => {
    const subs = category.subCategories ?? [];

    return (
        <article className="group/card relative overflow-hidden rounded-2xl border border-border-hover bg-darkness transition-all duration-300 hover:border-text-secondary/30 hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]">
            <div className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-platinum/5 blur-2xl opacity-0 transition-opacity duration-300 group-hover/card:opacity-100" />

            <header className="relative flex items-center gap-3 border-b border-border-hover/60 px-5 py-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-dark-primary to-darkness border border-border-hover text-platinum">
                    <LogoIcon />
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
                        <span>{subs.length} подкатегорий</span>
                    </p>
                </div>

                {/* Удалить категорию */}
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDeleteCategory(category)}
                    aria-label={`Удалить категорию ${category.name}`}
                    className="h-9 w-9 shrink-0 p-0 text-text-secondary hover:bg-red-500/10 hover:text-red-400"
                >
                    <LogoIcon />
                </Button>

                {/* Создать подкатегорию */}
                <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onCreateSub(category)}
                    aria-label={`Создать подкатегорию в ${category.name}`}
                    className="h-9 shrink-0 gap-1.5"
                >
                    <LogoIcon />
                    <span className="hidden sm:inline">Добавить</span>
                </Button>
            </header>

            <div className="relative p-2">
                {subs.length === 0 ? (
                    <p className="px-3 py-4 text-center text-xs text-text-secondary italic">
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

                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => onDeleteSub(category, sub)}
                                    aria-label={`Удалить подкатегорию ${sub.name}`}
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
