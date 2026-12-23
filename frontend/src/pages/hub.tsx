import * as React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '@/component/core';
import { BookIcon, ForgeIcon, LogoIcon, MapIcon, PersonIcon } from '@/assets/icon';
import { cn } from '@/lib/func';
import { Title } from '@/component/ui/title';
import { Background } from '@/component/widget';
import { useMutationRequest } from '@/lib/hook';
import { categoryService } from '@/service';
import type { AttributePattern, SubCategory } from '@/model';

export interface Category {
    id: number;
    name: string;
    AttributePatternId?: number | null;
    AttributePattern?: AttributePattern | null;
    subCategories?: SubCategory[] | null;
}

interface HubItem {
    id: string | number;
    title: string;
    description: string;
    href: string;
    icon: React.ReactNode;
}

const DEFAULT_ICON = <LogoIcon className="transition duration-300" />;

const ICON_BY_NAME: Record<string, React.ReactNode> = {
    персонаж: <PersonIcon />,
    персонажи: <PersonIcon />,
    сущность: <BookIcon />,
    сущности: <BookIcon />,
    предмет: <ForgeIcon />,
    предметы: <ForgeIcon />,
    карта: <MapIcon />,
    карты: <MapIcon />,
    механика: DEFAULT_ICON,
    механики: DEFAULT_ICON,
};

const pickIcon = (name: string) =>
    ICON_BY_NAME[name.trim().toLowerCase()] ?? DEFAULT_ICON;

export const Hub = () => {
    const { items: categories = [], loading } = useMutationRequest<
        undefined,
        { categories: Category[] },
        Category
    >(
        () =>
            categoryService
                .list()
                .then((r) => ({ categories: r.data ?? [] })),
        'categories',
        {
            items: [],
        },
    );

    const items = React.useMemo<HubItem[]>(() => {
        const fromCategories: HubItem[] = categories.map((c) => ({
            id: c.id,
            title: c.name,
            description: c.AttributePattern?.name ?? 'Категория',
            href: `/redactor-card/${c.name}/`,
            icon: pickIcon(c.name),
        }));

        return fromCategories;
    }, [categories]);

    return (
        <Layout
            maxWidth="max-w-[1400px] h-[100vh]"
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Создание' },
            ]}
        >
            <Background />
            <div className="flex min-h-[calc(100dvh-12rem)] flex-col items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
                <header className="mb-4 flex flex-col items-center gap-3 text-center sm:mb-12">
                    <Title
                        size="xl"
                        className="font-extrabold tracking-tight text-platinum sm:text-4xl min-[900px]:text-5xl 2xl:text-6xl"
                    >
                        Что создаём?
                    </Title>
                    <p className="max-w-md text-sm text-smoke-muted sm:text-base">
                        Выберите тип контента, и мы поможем заполнить всё необходимое.
                    </p>
                </header>

                <div className="flex flex-wrap justify-center gap-4 sm:gap-5 lg:gap-6">
                    {loading
                        ? Array.from({ length: 4 }).map((_, i) => (
                            <div
                                key={i}
                                className="aspect-square w-36 animate-pulse rounded-2xl bg-dark-card/60 sm:w-44 lg:w-48 xl:w-52 2xl:w-56"
                            />
                        ))
                        : items.map((item) => (
                            <Link
                                key={item.id}
                                to={item.href}
                                className={cn(
                                    'group flex aspect-square w-36 flex-col items-center justify-center gap-2 rounded-2xl p-4 sm:w-36 sm:gap-3 sm:p-6 lg:w-40 xl:w-42 2xl:w-46',
                                    'border-2 border-white/20 bg-dark-card/60 backdrop-blur-sm',
                                    'transition-all duration-300 hover:-translate-y-1 hover:border-dragon-magic/60 hover:bg-dark-card',
                                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dragon-magic',
                                )}
                            >
                                <span className="flex items-center justify-center text-2xl sm:text-3xl">
                                    {item.icon}
                                </span>
                                <Title
                                    as="h2"
                                    size="sm"
                                    className="text-center text-sm text-platinum transition-colors group-hover:text-dragon-magic sm:text-base"
                                >
                                    {item.title}
                                </Title>
                                <p className="line-clamp-2 text-center text-xs group-hover:text-dragon-magic">
                                    {item.description}
                                </p>
                            </Link>
                        ))}
                </div>
            </div>
        </Layout>
    );
};
