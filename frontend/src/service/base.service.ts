export const DEFAULT_TAKE = 20;

/**
 * Проверяет, что id — валидное положительное число.
 * Бросает Error, если id невалиден.
 */
export function validateId(id: unknown, fieldName = 'id'): number {
    const num = Number(id);
    if (!Number.isFinite(num) || num <= 0) {
        throw new Error(`${fieldName}: invalid id (${String(id)})`);
    }
    return num;
}

/**
 * Базовый класс для всех сервисов. Предоставляет общие утилиты.
 */
export class BaseService {
    protected readonly defaultTake = DEFAULT_TAKE;

    protected validateId(id: unknown, fieldName = 'id'): number {
        return validateId(id, fieldName);
    }
}