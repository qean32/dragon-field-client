import { Link } from 'react-router-dom';
import { cn } from '@/lib/func';
import { useUser } from '@/store';

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface Props {
    src?: string;
    size?: AvatarSize;
    className?: string;
    to?: string;
}

const CONTAINER_SIZE: Record<AvatarSize, string> = {
    xs: 'h-8 w-8',
    sm: 'h-12 w-12',
    md: 'h-20 w-20 sm:h-24 sm:w-24 2xl:h-28 2xl:w-28',
    lg: 'h-28 w-28 sm:h-32 sm:w-32 2xl:h-40 2xl:w-40',
    xl: 'h-36 w-36 sm:h-44 sm:w-44 2xl:h-52 2xl:w-52',
};

const TEXT_SIZE: Record<AvatarSize, string> = {
    xs: 'text-xs',
    sm: 'text-base',
    md: 'text-2xl sm:text-3xl 2xl:text-4xl',
    lg: 'text-3xl sm:text-4xl 2xl:text-5xl',
    xl: 'text-4xl sm:text-5xl 2xl:text-6xl',
};

export const ProfileAvatar = ({
    src,
    size = 'md',
    className,
    to,
}: Props) => {
    const { user, loading } = useUser();

    const initial = user?.name?.trim().charAt(0).toUpperCase() || '?';
    const href = to ?? (user ? `/profile/${user.id}` : '/auth');
    const label = user ? `Профиль ${user.name ?? ''}`.trim() : 'Войти';

    if (loading) {
        return (
            <div
                aria-hidden="true"
                className={cn(
                    'shrink-0 animate-pulse rounded-full bg-border-hover',
                    CONTAINER_SIZE[size],
                    className,
                )}
            />
        );
    }

    return (
        <Link
            to={href}
            aria-label={label}
            title={user?.name}
            className={cn(
                'relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-dark-primary',
                'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-platinum',
                CONTAINER_SIZE[size],
                className,
            )}
        >
            {src ? (
                <img
                    src={src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                />
            ) : (
                <span
                    aria-hidden="true"
                    className={cn('font-bold text-text-secondary', TEXT_SIZE[size])}
                >
                    {initial}
                </span>
            )}
        </Link>
    );
};
