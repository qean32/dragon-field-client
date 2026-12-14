import { useCallback, useMemo, useState } from 'react';
import { Layout, DynamicPagination } from '@/component/core';
import { Title } from '@/component/ui/title';
import type { User } from '@/model';
import type { paginationAttrType } from '@/model';
import { userService } from '@/service';
import { ErrorNotification, UsersLoading } from '@/component/widget';
import { ControlledSearch, UserCard } from '@/component/ui';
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
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <Title
                        as="h1"
                        size="xl"
                        className="font-bold tracking-tight text-platinum"
                    >
                        Пользователи
                    </Title>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-text-secondary">
                        Список зарегистрированных пользователей. Используйте
                        поиск для фильтрации.
                    </p>
                </div>
            </div>

            <div className="mt-4">
                <ControlledSearch
                    value={search}
                    setValue={handleSearch}
                    placeholder="Поиск по имени или email"
                />
            </div>

            <DynamicPagination<User, paginationAttrType & { search?: string }, UserListResult>
                ErrorNotification={renderError}
                Loading={UsersLoading}
                className="mt-6 grid grid-cols-1 gap-4 transition duration-1000 sm:grid-cols-2 xl:grid-cols-3"
                fn={userService.list}
                arrayKey="users"
                param={param}
                renderItem={renderCard}
            />
        </Layout>
    );
};
