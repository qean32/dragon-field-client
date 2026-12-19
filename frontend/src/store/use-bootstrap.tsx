import * as React from 'react';
import { useCategoriesStore } from './categories';
import { useStatsStore } from './stats';
import { useTagsStore } from './tags';
import { useUserStore } from './user';

/**
 * Загружает все глобальные данные один раз при монтировании.
 * Заменяет useEffect-ы, которые раньше жили внутри провайдеров.
 */
export function useBootstrap() {
    React.useEffect(() => {
        void useUserStore.getState().refetch();
        void useStatsStore.getState().refetch();
        void useCategoriesStore.getState().refetch();
        void useTagsStore.getState().refetch();
    }, []);
}
