import { Tag } from '@/component/ui';
import { cn } from '@/lib/func';
import type { Tag as TagModel } from '@/model';

interface Props {
    rating?: number;
    votes?: number;
    tags?: (TagModel | string)[];
    className?: string;
}

const pluralize = (n: number, one: string, few: string, many: string): string => {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
    return many;
};

export const Stats = ({ rating, votes, tags, className }: Props) => {
    const hasRating = typeof rating === 'number' && Number.isFinite(rating);
    const hasVotes = typeof votes === 'number';
    const safeTags = tags ?? [];
    const hasTags = safeTags.length > 0;

    if (!hasRating && !hasVotes && !hasTags) return null;

    return (
        <div className={cn('flex flex-col gap-2', className)}>
            {(hasRating || hasVotes) && (
                <div className="flex flex-wrap items-center gap-3">
                    {hasRating && (
                        <Tag
                            className="gap-1.5 border-dragon bg-dragon-soft text-smoke"
                            aria-label={`Рейтинг: ${rating}`}
                        >
                            <svg
                                width="12"
                                height="12"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                aria-hidden="true"
                                className="text-dragon"
                            >
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                            </svg>
                            {rating.toFixed(1)}
                        </Tag>
                    )}
                    {hasVotes && (
                        <Tag aria-label={`${votes} ${pluralize(votes, 'голос', 'голоса', 'голосов')}`}>
                            {votes} {pluralize(votes, 'голос', 'голоса', 'голосов')}
                        </Tag>
                    )}
                </div>
            )}

            {hasTags && (
                <div className="flex flex-wrap items-center gap-3">
                    {safeTags.map((tag, idx) => {
                        const label = typeof tag === 'string' ? tag : tag.name;
                        const key = typeof tag === 'string' ? `${idx}-${tag}` : tag.id;
                        return <Tag key={key}>{label}</Tag>;
                    })}
                </div>
            )}
        </div>
    );
};
