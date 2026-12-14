import * as React from 'react';
import { cn, handleRequest, toast_ } from '@/lib/func';
import type { Comment } from '@/model';
import { commentService } from '@/service';
import { CommentForm } from '@/component/widget/form/comment';
import { CommentList } from './comment-list';

interface Props {
    cardId: number;
    initialComments?: Comment[] | null;
    className?: string;
}

export const Comments = ({ cardId, initialComments, className }: Props) => {
    const [comments, setComments] = React.useState<Comment[]>(initialComments ?? []);
    const [deletingId, setDeletingId] = React.useState<number | null>(null);

    const handleCreate = React.useCallback((comment: Comment) => {
        setComments((prev) => [...prev, comment]);
    }, []);

    const handleDelete = React.useCallback(
        async (comment: Comment) => {
            if (deletingId != null) return;
            setDeletingId(comment.id);
            try {
                await handleRequest<void, void>({
                    data: undefined,
                    fetch: () => commentService.delete(comment.id),
                    callback: () => {
                        toast_('Комментарий удалён');
                        setComments((prev) => prev.filter((c) => c.id !== comment.id));
                    },
                });
            } finally {
                setDeletingId(null);
            }
        },
        [deletingId],
    );

    return (
        <div className={cn('flex flex-col gap-6', className)}>
            <CommentList
                comments={comments}
                onDelete={handleDelete}
                deletingId={deletingId}
            />
            <CommentForm cardId={cardId} onCreated={handleCreate} />
        </div>
    );
};
