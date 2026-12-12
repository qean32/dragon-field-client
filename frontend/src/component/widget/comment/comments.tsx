import { useState } from "react";
import { cn } from "@/lib/func";
import type { Comment } from "@/model";
import { commentService } from "@/service";
import { handleRequest, toast_ } from "@/lib/func";
import { CommentForm } from "@/component/widget/form/comment";
import { CommentList } from "./comment-list";

interface Props {
    cardId: number;
    initialComments?: Comment[] | null;
    className?: string;
}

export const Comments = ({
    cardId,
    initialComments,
    className,
}: Props) => {
    const [comments, setComments] = useState<Comment[]>(initialComments ?? []);

    const handleCreate = (comment: Comment) => {
        setComments((prev) => [...prev, comment]);
    };

    const handleDelete = async (id: number) => {
        await handleRequest<void, void>({
            data: undefined as unknown as void,
            fetch: () => commentService.delete(id),
            callback: () => {
                toast_("Комментарий удалён");
                setComments((prev) => prev.filter((c) => c.id !== id));
            },
        });
    };

    return (
        <div className={cn("flex flex-col gap-6", className)}>
            <CommentList comments={comments} onDelete={handleDelete} />
            <CommentForm cardId={cardId} onCreated={handleCreate} />
        </div>
    );
};
