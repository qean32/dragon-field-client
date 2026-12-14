import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/func';
import { SidebarItem } from './sidebar-item';
import {
    ArrowIcon,
    BookIcon,
    CommunityIcon,
    ForgeIcon,
    HomeIcon,
    LogoIcon,
} from '@/assets/icon';
import { useBack } from '@/lib/hook';
import { ProfileAvatar } from '@/component/ui/profile/profile-avatar';
import { ViewAdmin } from '@/component/core/protected';

interface Props {
    className?: string;
}

const MAIN_NAV = [
    { href: '/', label: 'Главная', Icon: HomeIcon },
    { href: '/hub', label: 'Создать', Icon: ForgeIcon },
    { href: '/community', label: 'Сообщество', Icon: CommunityIcon },
    { href: '/catalog', label: 'Каталог', Icon: BookIcon },
] as const;

const ADMIN_NAV = [
    { href: '/categories', label: 'Категории', Icon: CommunityIcon },
    { href: '/stats', label: 'Статы', Icon: CommunityIcon },
    { href: '/tags', label: 'Тэги', Icon: CommunityIcon },
] as const;

export const Sidebar = ({ className }: Props) => {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const goBack = useBack();

    const isActive = useCallback(
        (path: string) =>
            path === '/' ? pathname === '/' : pathname.startsWith(path),
        [pathname],
    );

    return (
        <aside
            className={cn(
                'fixed left-0 top-0 z-40 flex h-dvh w-16 flex-col items-center',
                'gap-2 bg-darkness px-2 py-4',
                className,
            )}
        >
            <nav
                className="flex min-h-0 w-full flex-1 flex-col items-center gap-2 scrollbar-none"
                aria-label="Основная навигация"
            >
                <SidebarItem
                    icon={<ArrowIcon className="rotate-90" />}
                    label="Назад"
                    onClick={() => goBack()}
                />

                {MAIN_NAV.map(({ href, label, Icon }) => (
                    <SidebarItem
                        key={href}
                        icon={<Icon />}
                        label={label}
                        onClick={() => navigate(href)}
                        active={isActive(href)}
                    />
                ))}

                <ViewAdmin>
                    {ADMIN_NAV.map(({ href, label, Icon }) => (
                        <SidebarItem
                            key={href}
                            icon={<Icon />}
                            label={label}
                            onClick={() => navigate(href)}
                            active={isActive(href)}
                        />
                    ))}
                </ViewAdmin>
            </nav>

            <div className="flex shrink-0 flex-col items-center gap-2">
                <SidebarItem icon={<LogoIcon />} label="Настройки" />
                <ProfileAvatar size="xs" />
            </div>
        </aside>
    );
};
