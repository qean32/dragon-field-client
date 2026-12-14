import {
    CreateTag,
    GetTags,
    DeleteTag,
} from '../../bindings/dfclient/pkg/service/tagservice';
import type { Tag } from '../../bindings/dfclient/pkg/model/models';
import type { TagListResult } from '../../bindings/dfclient/pkg/service';

export class TagService {
    create(name: string): Promise<Tag> {
        return CreateTag(name);
    }

    list(search: string | null = null): Promise<TagListResult> {
        return GetTags(search);
    }

    async delete(id: number): Promise<void> {
        if (!Number.isFinite(id) || id <= 0) {
            throw new Error(`delete: invalid id (${id})`);
        }
        await DeleteTag(id);
    }
}

export const tagService = new TagService();
