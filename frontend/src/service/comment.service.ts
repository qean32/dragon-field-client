import {
    CreateComment,
    DeleteComment,
} from '../../bindings/dfclient/pkg/service/commentservice';
import type { Comment } from '@/model';
import type { commentFormSchema } from '@/model';
import { toUploadInput } from '@/lib/func';
import { BaseService, validateId } from './base.service';

export class CommentService extends BaseService {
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
        validateId(id);
        await DeleteComment(id);
    }
}

export const commentService = new CommentService();
