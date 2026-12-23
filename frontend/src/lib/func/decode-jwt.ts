import { jwtDecode } from 'jwt-decode';

export function decodeJwt(token) {
    if (!token || typeof token !== 'string') {
        throw new Error('Token must be a non-empty string');
    }

    try {
        return jwtDecode(token);
    } catch (error) {
        throw new Error(`Invalid JWT: ${error}`);
    }
}
