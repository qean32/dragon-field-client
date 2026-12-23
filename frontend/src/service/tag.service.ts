import {
    Create,
    GetList,
    Delete,
} from '../../bindings/dfclient/pkg/service/tagservice';
import type { Tag } from '../../bindings/dfclient/pkg/model/models';
import type { ListResult } from '../../bindings/dfclient/pkg/service';
import { BaseService, validateId } from './base.service';

export class TagService extends BaseService {
    create(name: string): Promise<Tag> {
        return Create(name);
    }

    list(search: string | null = null): Promise<ListResult> {
        return GetList(search);
    }

    async delete(id: number): Promise<void> {
        validateId(id);
        await Delete(id);
    }
}

export const tagService = new TagService();
