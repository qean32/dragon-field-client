import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '@/component/core';
import {
    BookIcon,
    ForgeIcon,
    LogoIcon,
    MapIcon,
    PersonIcon,
} from '@/assets/icon';
import { cn } from '@/lib/func';
import { Title } from '@/component/ui/title';
import { Background } from '@/component/widget';
import { useMutationRequest } from '@/lib/hook'; // подставь правильный путь
import { categoryService } from '@/service';
import { StatKit, SubCategory } from '@/model';

export interface Category {
    id: number;
    name: string;
    statKitId?: number | null;
    statKit?: StatKit | null;
    subCategories?: SubCategory[] | null;
}

interface HubItem {
    id: string | number;
    title: string;
    description: string;
    href: string;
    icon: React.ReactNode;
}

// Иконки по имени категории (регистронезависимо).
// Всё, что не совпало, получает LogoIcon.
const ICON_BY_NAME: Record<string, React.ReactNode> = {
    'персонаж': <PersonIcon />,
    'сущность': <BookIcon />,
    'предмет': <ForgeIcon />,
    'карта': <MapIcon />,
    'механика': <LogoIcon className="transition duration-300" />,
};

const pickIcon = (name: string) => ICON_BY_NAME[name.trim().toLowerCase()] ?? <LogoIcon className="transition duration-300" />;

// Фиксированные пункты, которых может не быть в categories
const STATIC_ITEMS: HubItem[] = [
    {
        id: 'static-tag',
        title: 'Тэг',
        description: 'Тэг',
        href: '/create-tag/',
        icon: <LogoIcon className="transition duration-300" />,
    },
];

export const Hub = () => {
    const navigate = useNavigate();

    const [categories] = useMutationRequest<Category>(() =>
        categoryService.list().then((r) => r.categories ?? []),
    );

    const items = useMemo<HubItem[]>(() => {
        const fromCategories: HubItem[] = (categories ?? []).map((c) => ({
            id: c.id,
            title: c.name,
            description: c.statKit?.name ?? 'Категория', // либо любое описание по умолчанию
            href: `/redactor-card/${c.id}/`, // или `/redactor-card/${slug}/`, если есть slug
            icon: pickIcon(c.name),
        }));

        return [...fromCategories, ...STATIC_ITEMS];
    }, [categories]);

    return (
        <Layout
            maxWidth="max-w-[1400px]"
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Создание' },
            ]}
        >
            <Background />
            <div className="flex min-h-[calc(100dvh-12rem)] flex-col items-center justify-center py-10">
                <header className="mb-12 flex flex-col items-center gap-3 text-center">
                    <Title
                        children="Что создаём?"
                        size="xl"
                        className="font-extrabold tracking-tight text-white sm:text-4xl min-[900px]:text-5xl 2xl:text-6xl"
                    />
                    <p className="max-w-md text-sm text-smoke-muted sm:text-base">
                        Выберите тип контента, и мы поможем заполнить всё необходимое.
                    </p>
                </header>

                <div className="flex flex-wrap justify-center gap-5">
                    {items.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => navigate(item.href)}
                            className={cn(
                                'group flex aspect-square w-50 flex-col items-center justify-center gap-3 rounded-2xl p-6',
                                'bg-dark-card/60 border-3 border-white/20 backdrop-blur-sm icon-btn-container cursor-pointer',
                                'transition-all duration-300 hover:-translate-y-1 hover:border-dragon-magic/60 hover:bg-dark-card',
                                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dragon-magic',
                            )}
                        >
                            {item.icon}
                            <Title
                                as="h2"
                                size="sm"
                                children={item.title}
                                className="text-white transition-colors group-hover:text-dragon-magic"
                            />
                            <p className="text-xs group-hover:text-dragon-magic">
                                {item.description}
                            </p>
                        </button>
                    ))}
                </div>
            </div>
        </Layout>
    );
};
