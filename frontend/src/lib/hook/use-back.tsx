import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export const useBack = () => {
    const navigate = useNavigate();
    const location = useLocation();

    return useCallback(() => {
        const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
        if (idx > 0) {
            navigate(-1);
        } else {
            navigate("/");
        }
    }, [navigate, location.key]);
};
