import { Link } from 'react-router-dom';
import { cn } from '@/lib/func';
import type { User } from '@/model';

interface Props {
    user: User;
    index?: number;
    maxDelay?: number;
}

export const UserCard = ({ user, index = 0, maxDelay = 600 }: Props) => {
    const initial = user.name?.trim().charAt(0).toUpperCase() || '?';
    const delay = Math.min(index * 60, maxDelay);

    return (
        <Link
            to={`/profile/${user.id}`}
            style={{ animationDelay: `${delay}ms` }}
            prefetch="intent"
            className={cn(
                'animate-fade-in flex items-start gap-4 rounded-xl bg-darkness p-4',
                'transition-colors hover:bg-dark-primary',
                'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-platinum',
            )}
        >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-dark-primary">
                <span
                    className="text-lg font-semibold text-text-secondary"
                    aria-hidden="true"
                >
                    {initial}
                </span>
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-1">
                <span
                    className="truncate text-sm font-semibold text-platinum"
                    title={user.name}
                >
                    {user.name}
                </span>
                {user.email && (
                    <span className="truncate text-xs text-text-secondary">
                        {user.email}
                    </span>
                )}
                {user.bio && (
                    <p className="line-clamp-2 text-xs text-smoke-muted">
                        {user.bio}
                    </p>
                )}
                {user.role && (
                    <span className="mt-1 inline-block w-fit rounded-full bg-border-hover px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-text-secondary">
                        {user.role}
                    </span>
                )}
            </div>
        </Link>
    );
};
