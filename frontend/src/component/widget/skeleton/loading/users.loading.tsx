import { cn } from '@/lib/func';
import { SkeletonUser } from '../';

interface UsersLoadingProps {
    count?: number;
    className?: string;
}

export const UsersLoading = ({ count = 18, className }: UsersLoadingProps) => (
    <div
        role="status"
        aria-busy="true"
        aria-label="Загрузка пользователей"
        className={cn(
            'mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3',
            className,
        )}
    >
        {Array.from({ length: count }, (_, i) => (
            <SkeletonUser key={i} />
        ))}
    </div>
);
