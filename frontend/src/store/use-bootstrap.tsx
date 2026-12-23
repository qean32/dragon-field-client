import * as React from 'react';
import { useCategoriesStore } from './categories';
import { useAttributeStore } from './attributes';
import { useTagsStore } from './tags';
import { useUserStore } from './user';

/**
 * Загружает все глобальные данные один раз при монтировании.
 * Заменяет useEffect-ы, которые раньше жили внутри провайдеров.
 */
export function useBootstrap() {
    React.useEffect(() => {
        void useUserStore.getState().refetch();
        void useAttributeStore.getState().refetch();
        void useCategoriesStore.getState().refetch();
        void useTagsStore.getState().refetch();
    }, []);
}
