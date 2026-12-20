import { useCallback, useMemo, useState } from 'react';
import { Layout, DynamicPagination } from '@/component/core';
import type { User } from '@/model';
import { userService } from '@/service';
import { ErrorNotification, UsersLoading } from '@/component/widget';
import { ControlledSearch, PageHeader, UserCard } from '@/component/ui';
import { useDebounce } from '@/lib/hook';
import type { UserListResult } from '../../../bindings/dfclient/pkg/service';

const take = 10;

export const Community = () => {
    const [rawSearch, setRawSearch] = useState('');
    const search = useDebounce(rawSearch);

    const param = useMemo(
        () => ({
            search: search.trim(),
            skip: 0,
            take,
        }),
        [search],
    );

    const handleSearch = useCallback((value: string) => {
        setRawSearch(value);
    }, []);

    const renderCard = useCallback((user: User) => <UserCard user={user} />, []);

    const renderError = useCallback(
        () => (
            <ErrorNotification
                title="Пользователи"
                message="Не удалось загрузить пользователей"
            />
        ),
        [],
    );

    return (
        <Layout
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Пользователи' },
            ]}
        >
            <PageHeader
                title="Пользователи"
                description="Список зарегистрированных пользователей. Используйте поиск для фильтрации."
            />

            <div className="mt-4">
                <ControlledSearch
                    value={search}
                    setValue={handleSearch}
                    placeholder="Поиск по имени или email"
                />
            </div>

            <DynamicPagination<User, {
                search?: string
            }, UserListResult>
                ErrorNotification={renderError}
                Loading={UsersLoading}
                className="mt-6 grid grid-cols-1 gap-4 transition duration-1000 sm:grid-cols-2 xl:grid-cols-3"
                fatchFn={userService.list}
                arrayKey="users"
                param={param}
                renderItem={renderCard}
            />
        </Layout>
    );
};
