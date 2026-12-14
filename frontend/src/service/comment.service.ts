import {
    CreateComment,
    DeleteComment,
} from '../../bindings/dfclient/pkg/service/commentservice';
import type { Comment } from '@/model';
import type { commentFormSchema } from '@/model';
import { toUploadInput } from '@/lib/func';

export class CommentService {
    async create(data: commentFormSchema & { cardId: number }): Promise<Comment> {
        const files = data.files?.length
            ? await Promise.all(data.files.map(toUploadInput))
            : [];

        return CreateComment({
            cardId: data.cardId,
            message: data.message,
            files,
        });
    }

    async delete(id: number): Promise<void> {
        if (!Number.isFinite(id) || id <= 0) {
            throw new Error(`deleteComment: invalid id (${id})`);
        }
        await DeleteComment(id);
    }
}

export const commentService = new CommentService();
