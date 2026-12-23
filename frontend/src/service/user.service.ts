import {
    Get,
    GetList,
    Update,
} from '../../bindings/dfclient/pkg/service/userservice';
import type { User } from '../../bindings/dfclient/pkg/model/models';
import type { ListResult } from '../../bindings/dfclient/pkg/service';
import { BaseService, validateId } from './base.service';

export class UserService extends BaseService {
    get(id: number): Promise<User> {
        validateId(id);
        return Get(id);
    }

    list({
        skip = 0,
        take = 50,
        search = '',
    }: any & { search?: string }): Promise<ListResult> {
        return GetList(skip, take, search);
    }

    update(name?: string, bio?: string): Promise<User> {
        return Update(name ?? null, bio ?? null);
    }
}

export const userService = new UserService();
