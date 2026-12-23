import {
    Registration,
    Auth,
    Refresh,
    Logout,
    ResetPassword,
    ChangePassword,
} from '../../bindings/dfclient/pkg/service/authservice';
import type { User } from '../../bindings/dfclient/pkg/model/models';
import { AuthFormSchema, ChangePasswordFormSchema, RegistrationFormSchema, ResetPasswordFormSchema } from '@/model';

export interface AuthResult {
    accessToken: string;
    refreshToken: string;
    user: User;
}

export class AuthService {
    registration(data: RegistrationFormSchema): Promise<AuthResult> {
        return Registration(data.name, data.email, data.password);
    }

    auth(data: AuthFormSchema): Promise<AuthResult> {
        return Auth(data.email, data.password);
    }

    refresh(): Promise<AuthResult> {
        return Refresh();
    }

    async logout(): Promise<void> {
        await Logout();
    }

    async resetPassword(data: ResetPasswordFormSchema): Promise<void> {
        await ResetPassword(data.email);
    }

    async changePassword(data: ChangePasswordFormSchema): Promise<void> {
        await ChangePassword(data.password);
    }
}

export const authService = new AuthService();
