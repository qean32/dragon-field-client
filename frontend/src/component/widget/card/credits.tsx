import { Link } from 'react-router-dom';
import { cn } from '@/lib/func';
import type { User } from '@/model';

interface Props {
    author?: User | null;
    onClick?: () => void;
    className?: string;
}

export const Credits = ({ author, onClick, className }: Props) => {
    if (!author) return null;

    const name = author.name?.trim() || 'Аноним';

    return (
        <div
            className={cn(
                'flex w-fit items-center gap-2 text-sm text-smoke-muted',
                className,
            )}
        >
            Автор:{' '}
            <Link
                to={`/profile/${author.id}`}
                onClick={onClick}
                title={name}
                className="truncate text-magic-light hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-platinum"
            >
                {name}
            </Link>
        </div>
    );
};
