import { useLocation, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/func';
import { SidebarItem } from './sidebar-item';
import { ArrowIcon, BookIcon, CommunityIcon, ForgeIcon, HomeIcon, LogoIcon } from '@/assets/icon';
import { useBack } from '@/lib/hook';
import { ProfileAvatar } from '@/component/ui/profile/profile-avatar';
import { ViewAdmin } from '@/component/core/protected';

interface Props {
    className?: string;
}

export const Sidebar = ({ className }: Props) => {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const goBack = useBack()

    const isActive = (path: string) =>
        path === '/' ? pathname === '/' : pathname.startsWith(path);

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
                    icon={<ArrowIcon className='rotate-90' />}
                    label="Назад"
                    onClick={() => goBack()}
                />
                <SidebarItem
                    icon={<HomeIcon />}
                    label="Главная"
                    onClick={() => navigate('/')}
                    active={isActive('/')}
                />
                <SidebarItem
                    icon={<ForgeIcon />}
                    label="Создать"
                    onClick={() => navigate('/hub')}
                    active={isActive('/hub')}
                />
                <SidebarItem
                    icon={<ForgeIcon />}
                    label="community"
                    onClick={() => navigate('/community')}
                    active={isActive('/community')}
                />
                <SidebarItem
                    icon={<BookIcon />}
                    label="Каталог"
                    onClick={() => navigate('/catalog')}
                    active={isActive('/catalog')}
                />

                -

                <ViewAdmin>
                    <SidebarItem
                        icon={<CommunityIcon />}
                        label="categories"
                        onClick={() => navigate('/categories')}
                        active={isActive('/categories')}
                    />
                </ViewAdmin>
                <ViewAdmin>
                    <SidebarItem
                        icon={<CommunityIcon />}
                        label="stats"
                        onClick={() => navigate('/stats')}
                        active={isActive('/stats')}
                    />
                </ViewAdmin>
                <ViewAdmin>
                    <SidebarItem
                        icon={<CommunityIcon />}
                        label="tags"
                        onClick={() => navigate('/tags')}
                        active={isActive('/tags')}
                    />
                </ViewAdmin>
            </nav>

            <div className="flex shrink-0 flex-col items-center gap-2">
                <SidebarItem
                    icon={<LogoIcon />}
                    label="Настройки"
                />
                <ProfileAvatar size='xs' />
            </div>
        </aside>
    );
};
