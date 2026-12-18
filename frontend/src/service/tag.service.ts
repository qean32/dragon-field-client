import {
    CreateTag,
    GetTags,
    DeleteTag,
} from '../../bindings/dfclient/pkg/service/tagservice';
import type { Tag } from '../../bindings/dfclient/pkg/model/models';
import type { TagListResult } from '../../bindings/dfclient/pkg/service';
import { BaseService, validateId } from './base.service';

export class TagService extends BaseService {
    create(name: string): Promise<Tag> {
        return CreateTag(name);
    }

    list(search: string | null = null): Promise<TagListResult> {
        return GetTags(search);
    }

    async delete(id: number): Promise<void> {
        validateId(id);
        await DeleteTag(id);
    }
}

export const tagService = new TagService();
