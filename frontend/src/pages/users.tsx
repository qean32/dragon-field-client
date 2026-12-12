import { useCallback, useMemo, useState } from "react";
import { Layout, DynamicPagination } from "@/component/core";
import { Title } from "@/component/ui/title";
import type { User } from "@/model";
import { userService } from "@/service";
import {
    ErrorNotification,
    UsersLoading,
} from "@/component/widget";
import { ControlledSearch, UserCard } from "@/component/ui";

export const Users = () => {
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(0); // если пагинация управляется снаружи

    const take = 10;

    /* ---------- Параметры запроса ---------- */
    // useMemo — чтобы объект не менялся на каждый рендер и DynamicPagination
    // не дёргал запрос повторно без причины.
    const param = useMemo(
        () => ({
            search: search.trim(),
            skip: page * take,
            take,
        }),
        [search, page]
    );

    /* ---------- Поиск ---------- */
    const handleSearch = useCallback((value: string) => {
        setSearch(value);
        setPage(0);
    }, []);

    const errorNotification = useCallback(
        ({ onRetry }: { onRetry?: () => void }) => (
            <ErrorNotification
                title="Пользователи"
                message="Не удалось загрузить пользователей"
                onRetry={onRetry ?? (() => window.location.reload())}
            />
        ),
        []
    );

    return (
        <Layout
            breadcrumbs={[
                { label: "Главная", href: "/" },
                { label: "Пользователи" },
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

            <DynamicPagination
                ErrorNotification={errorNotification}
                Loading={UsersLoading}
                className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 transition duration-1000"
                fn={userService.list}
                arrayKey="users"
                param={param}
                renderItem={(user: User) => <UserCard user={user} />}
            />
        </Layout>
    );
};
