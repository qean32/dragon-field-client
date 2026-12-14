import {
    UpdateUser,
    GetUser,
} from '../../bindings/dfclient/pkg/service/userservice';
import {
    Registration,
    Auth,
    Refresh,
    Logout,
    ResetPassword,
    ChangePassword,
} from '../../bindings/dfclient/pkg/service/authservice';
import type { User } from '../../bindings/dfclient/pkg/model/models';
import type {
    registrationFormSchema,
    authFormSchema,
    changePasswordFormSchema,
    resetPasswordFormSchema,
} from '@/model/schema';

export interface AuthResult {
    accessToken: string;
    refreshToken: string;
    user: User;
}

export class AuthService {
    registration(data: registrationFormSchema): Promise<AuthResult> {
        return Registration(data.name, data.email, data.password);
    }

    auth(data: authFormSchema): Promise<AuthResult> {
        return Auth(data.email, data.password);
    }

    refresh(): Promise<AuthResult> {
        return Refresh();
    }

    async logout(): Promise<void> {
        await Logout();
    }

    async resetPassword(data: resetPasswordFormSchema): Promise<void> {
        await ResetPassword(data.email);
    }

    async changePassword(data: changePasswordFormSchema): Promise<void> {
        await ChangePassword(data.password);
    }

    updateProfile(name?: string, bio?: string): Promise<User> {
        return UpdateUser(name ?? null, bio ?? null);
    }

    getUser(id: number): Promise<User> {
        return GetUser(id);
    }

    me(id: number): Promise<User> {
        return GetUser(id);
    }
}

export const authService = new AuthService();
