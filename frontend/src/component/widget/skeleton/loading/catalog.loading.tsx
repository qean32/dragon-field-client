import React from 'react';
import { CardSkeleton } from '../skeleton-card';

const SKELETON_COUNT = 12;
const SKELETON_ITEMS = Array.from({ length: SKELETON_COUNT }, (_, i) => i);

export const CatalogLoading: React.FC = () => {
    return (
        <div
            role="status"
            aria-busy="true"
            aria-label="Загрузка каталога"
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 min-[900px]:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6"
        >
            {SKELETON_ITEMS.map((i) => (
                <CardSkeleton key={i} />
            ))}
        </div>
    );
};
