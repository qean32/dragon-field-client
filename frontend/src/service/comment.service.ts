import {
    CreateComment,
    DeleteComment,
} from "../../bindings/dfclient/pkg/service/commentservice";
import type {
    CreateCommentInput,
} from "../../bindings/dfclient/pkg/service/index";
import { commentFormSchema } from "@/model";
import { toUploadInput } from "@/lib/func";
import { type Comment } from "@/model";

export interface CommentFilters {
    cardId: number;
    skip?: number;
    take?: number;
    authorId?: number | null;
}

export class CommentService {
    async create(data: commentFormSchema): Promise<Comment> {
        const files = data.files
            ? await Promise.all(data.files.map(toUploadInput))
            : null;

        return CreateComment({
            cardId: data.cardId,
            message: data.message,
            files,
        } as CreateCommentInput);
    }

    async delete(id: number): Promise<void> {
        if (!id) {
            throw new Error("deleteComment: id is required");
        }
        await DeleteComment(id);
    }
}

export const commentService = new CommentService();
