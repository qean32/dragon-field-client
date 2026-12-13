import { cn } from "@/lib/func";
import { User } from "@/model";
import { Link } from "react-router-dom";

export const UserCard = ({ user, index = 0 }: { user: User; index?: number }) => {
    const initial = user.name?.trim().charAt(0).toUpperCase() || '?';

    return (
        <Link
            to={`/profile/${user.id}`}
            style={{ animationDelay: `${index * 60}ms` }}
            className={cn(
                'animate-fade-in flex items-start gap-4 rounded-xl bg-darkness p-4',
                'transition-colors hover:bg-dark-primary',
            )}
        >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-border-hover">
                <span className="text-lg font-semibold text-text-secondary">
                    {initial}
                </span>
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="truncate text-sm font-semibold text-platinum">
                    {user.name}
                </span>
                <span className="truncate text-xs text-text-secondary">
                    {user.email}
                </span>
                {user.bio && (
                    <p className="mt-1 line-clamp-2 text-xs text-smoke-muted">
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
