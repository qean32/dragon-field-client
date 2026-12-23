import type { Comment } from '@/model';
import { CommentItem } from './comment-item';

interface Props {
    comments: Comment[] | undefined;
    onDelete: (comment: Comment) => void;
    deletingId?: number | null;
    className?: string;
}

export const CommentList = ({ comments, onDelete, deletingId, className }: Props) => {
    const list = comments ?? [];
    if (list.length === 0) return null;

    return (
        <section aria-label="Комментарии" className={className}>
            <div className="flex flex-col">
                {list.map((comment) => (
                    <CommentItem
                        key={comment.id}
                        comment={comment}
                        onDelete={onDelete}
                        busy={deletingId === comment.id}
                    />
                ))}
            </div>
        </section>
    );
};
