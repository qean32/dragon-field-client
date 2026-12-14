import * as React from 'react';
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
    onEdit?: () => void;
}

const pluralize = (n: number, one: string, few: string, many: string): string => {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
    return many;
};

export const ProfileHeader = ({ user, className, stats, onEdit }: Props) => {
    const initial = user.name?.trim().charAt(0).toUpperCase() || '?';
    const { clear } = useUser();
    const [loggingOut, setLoggingOut] = React.useState(false);

    const handleLogout = React.useCallback(async () => {
        if (loggingOut) return;
        setLoggingOut(true);
        try {
            await handleRequest<null, void>({
                data: null,
                fetch: () => authService.logout(),
                callback: () => {
                    clear();
                    toast_('Вы покинули нас');
                },
                errcallback: () => {
                    clear();
                    toast_('Вы покинули нас');
                },
            });
        } finally {
            setLoggingOut(false);
        }
    }, [loggingOut, clear]);

    const titleId = React.useId();

    return (
        <section
            aria-labelledby={titleId}
            className={cn(
                'flex flex-col gap-5 rounded-2xl bg-darkness p-5 sm:flex-row sm:items-start sm:gap-6 sm:p-6 2xl:gap-8 2xl:p-8',
                className,
            )}
        >
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-dark-primary sm:h-24 sm:w-24 2xl:h-28 2xl:w-28">
                <span
                    aria-hidden="true"
                    className="text-2xl font-semibold text-text-secondary sm:text-3xl 2xl:text-4xl"
                >
                    {initial}
                </span>
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                        <Title
                            as="h1"
                            id={titleId}
                            size="xl"
                            className="font-bold tracking-tight text-platinum"
                        >
                            {user.name}
                        </Title>
                        {user.email && (
                            <p className="mt-1 text-sm font-medium text-text-secondary">
                                {user.email}
                            </p>
                        )}
                        {user.role && (
                            <span className="mt-1 inline-block rounded-full bg-border-hover px-2 py-0.5 text-xs font-medium text-text-secondary">
                                {user.role}
                            </span>
                        )}
                    </div>

                    <ViewAuthor payload_id={user.id}>
                        <div className="flex gap-3">
                            <HiddenButton onClick={onEdit} disabled={!onEdit}>
                                Редактировать профиль
                            </HiddenButton>
                            <HiddenButton onClick={handleLogout} disabled={loggingOut}>
                                {loggingOut ? 'Выход...' : 'Выход'}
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
                    <ProfileStats
                        items={[
                            {
                                label: pluralize(stats.works, 'работа', 'работы', 'работ'),
                                value: stats.works,
                            },
                        ]}
                    />
                )}
            </div>
        </section>
    );
};
