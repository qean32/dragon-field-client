import * as React from 'react';
import { useParams } from 'react-router-dom';
import { Layout } from '@/component/core';
import { ProfileHeader, ProfileWorks } from '@/component/ui/profile';
import { useGetRequest } from '@/lib/hook';
import type { User } from '@/model';
import { userService } from '@/service';

export const Profile = () => {
    const { id } = useParams();
    const userId = Number(id);
    const hasValidId = !!id && Number.isFinite(userId);

    const { data: user, loading, error } = useGetRequest<{ id: number }, User, { id: number }>({
        buildData: (p) => ({ id: p.id }),
        fetch: (d) => userService.get(d.id),
        params: { id: userId },
        depsKey: id,
        enabled: hasValidId,
    });

    return (
        <Layout
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Профиль', href: `/profile/${id}` },
            ]}
        >
            {loading && <ProfileHeaderSkeleton />}
            {error && <p className="text-sm text-dragon">Не удалось загрузить профиль</p>}
            {user && (
                <ProfileHeader
                    user={user}
                    stats={{ works: user.worksCount ?? 0 }}
                />
            )}
            <ProfileWorks works={user?.works ?? []} className="mt-6 sm:mt-8" />
        </Layout>
    );
};
