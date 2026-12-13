import { cn } from '@/lib/func';
import { useUser } from '@/store';
import { Link } from 'react-router-dom';

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface Props {
    src?: string;
    size?: AvatarSize;
    className?: string;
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
    size = 'md',
    className,
}: Props) => {
    const { user } = useUser()
    console.log(user)
    const initial = user?.name?.trim().charAt(0).toUpperCase() || '?';

    return (
        <Link
            className={cn(
                'relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-border-hover',
                CONTAINER_SIZE[size],
                className,
            )}
            to={user ? `/profile/${user.id}` : "/auth"}
        >
            <span
                className={cn(
                    'font-bold text-text-secondary',
                    TEXT_SIZE[size],
                )}
            >
                {user ? initial : "?"}
            </span>
        </Link>
    );
};
