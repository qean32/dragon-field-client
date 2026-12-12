import type { Comment } from "@/model";
import { CommentItem } from "./comment-item";

interface Props {
    comments: Comment[];
    onDelete: any;
}

export const CommentList = ({ comments, onDelete }: Props) => {
    if (comments.length === 0) return null;

    return (
        <div className="flex flex-col gap-0">
            {comments.map((comment) => (
                <CommentItem
                    key={comment.id}
                    comment={comment}
                    deleteHandler={onDelete}
                />
            ))}
        </div>
    );
};
