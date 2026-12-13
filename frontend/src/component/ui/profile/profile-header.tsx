import { HiddenButton } from '@/component/ui';
import { Title } from '@/component/ui/title';
import { cn, handleRequest, toast_ } from '@/lib/func';
import type { User } from '@/model';
import { ProfileStats } from './profile-stats';
import { ViewAuthor } from '@/component/core/protected';
import { authService } from '@/service';
import { useUser } from '@/store';

interface Props {
    user: User;
    className?: string;
    stats?: { works: number };
}

export const ProfileHeader = ({ user, className, stats }: Props) => {
    const initial = user.name.trim().charAt(0).toUpperCase() || '?';
    const { clear } = useUser()

    return (
        <section
            className={cn(
                'flex flex-col gap-5 rounded-2xl bg-darkness p-5 sm:flex-row sm:items-start sm:gap-6 sm:p-6 2xl:gap-8 2xl:p-8',
                className,
            )}
        >
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-border-hover sm:h-24 sm:w-24 2xl:h-28 2xl:w-28">
                <span className="text-2xl font-semibold text-text-secondary sm:text-3xl 2xl:text-4xl">
                    {initial}
                </span>
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                        <Title
                            as="h1"
                            size="xl"
                            className="font-bold tracking-tight text-platinum"
                        >
                            {user.name}
                        </Title>
                        <p className="mt-1 text-sm font-medium text-text-secondary">
                            {user.email}
                        </p>
                        {user.role && (
                            <span className="mt-1 inline-block rounded-full bg-border-hover px-2 py-0.5 text-xs font-medium text-text-secondary">
                                {user.role}
                            </span>
                        )}
                    </div>

                    <ViewAuthor payload_id={user.id}>
                        <div className='gap-3 flex'>
                            <HiddenButton>
                                Редактировать профиль
                            </HiddenButton>
                            <HiddenButton onClick={() => handleRequest<null, void>({
                                data: null,
                                fetch: authService.logout,
                                callback: () => {
                                    clear()
                                    toast_("Вы покинули нас")
                                },
                                errcallback: () => {
                                    clear()
                                    toast_("Вы покинули нас")
                                }
                            })}>
                                Выход
                            </HiddenButton>
                        </div>
                    </ViewAuthor>
                </div>

                {user.bio && (
                    <p className="max-w-2xl text-sm leading-relaxed text-text-secondary">
                        {user.bio}
                    </p>
                )}

                {stats && (
                    <ProfileStats items={[{ label: 'работ', value: stats.works }]} />
                )}
            </div>
        </section>
    );
};
