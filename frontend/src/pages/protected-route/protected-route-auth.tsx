import * as React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { NeedAuth } from '@/pages';
import { useUser } from '@/store/user';

interface Props {
    children: React.ReactNode;
    showStub?: boolean;
}

export const ProtectedRouteAuth = ({ children, showStub = false }: Props) => {
    const { user, loading } = useUser();
    const location = useLocation();

    if (loading) {
        return (
            <div className="flex min-h-dvh items-center justify-center">
                <span className="h-8 w-8 animate-spin rounded-full border-2 border-dragon border-t-transparent" />
            </div>
        );
    }

    if (!user) {
        if (showStub) return <NeedAuth />;
        return <Navigate to="/auth" state={{ from: location }} replace />;
    }

    return <>{children}</>;
};
