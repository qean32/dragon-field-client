import {
    GetUser,
    GetUsers,
    UpdateUser,
} from '../../bindings/dfclient/pkg/service/userservice';
import type { User } from '../../bindings/dfclient/pkg/model/models';
import type { paginationAttrType } from '@/model';
import type { UserListResult } from '../../bindings/dfclient/pkg/service';
import { BaseService, validateId } from './base.service';

export class UserService extends BaseService {
    get(id: number): Promise<User> {
        validateId(id);
        return GetUser(id);
    }

    list({
        skip = 0,
        take = 50,
        search = '',
    }: paginationAttrType & { search?: string }): Promise<UserListResult> {
        return GetUsers(skip, take, search);
    }

    update(name?: string, bio?: string): Promise<User> {
        return UpdateUser(name ?? null, bio ?? null);
    }
}

export const userService = new UserService();
