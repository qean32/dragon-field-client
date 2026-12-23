import * as React from 'react';
import { Button, FileLink } from '@/component/ui';
import { useUser } from '@/store/user';
import type { Comment } from '@/model';
import { cn } from '@/lib/func';

interface Props {
    comment: Comment;
    onDelete: (comment: Comment) => void;
    busy?: boolean;
    className?: string;
}

export const CommentItem = ({ comment, onDelete, busy = false, className }: Props) => {
    const { user } = useUser();
    const isAuthor = Number(comment.authorId) === Number(user?.id);

    const authorName = comment.author?.name?.trim() || 'Аноним';
    const files = (comment.files ?? []).filter((x): x is string => !!x);

    const date = React.useMemo(() => {
        const d = new Date(comment.createdAt);
        return Number.isNaN(d.getTime()) ? null : d;
    }, [comment.createdAt]);

    return (
        <article
            className={cn(
                'flex flex-col gap-3 border-t border-white/10 pt-4 first:border-0',
                className,
            )}
        >
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs text-smoke-muted">
                <span className="font-semibold text-smoke">{authorName}</span>
                {date && (
                    <time dateTime={date.toISOString()}>
                        {date.toLocaleString('ru-RU')}
                    </time>
                )}
            </div>

            {comment.message && (
                <div className="whitespace-pre-wrap text-sm leading-relaxed text-smoke">
                    {comment.message}
                </div>
            )}

            {files.length > 0 && (
                <div className="flex flex-col gap-2">
                    {files.map((url) => (
                        <FileLink key={url} url={url} />
                    ))}
                </div>
            )}

            {isAuthor && (
                <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={() => onDelete(comment)}
                    disabled={busy}
                    aria-label={`Удалить комментарий ${authorName}`}
                    className="self-start"
                >
                    {busy ? 'Удаление…' : 'Удалить'}
                </Button>
            )}
        </article>
    );
};
