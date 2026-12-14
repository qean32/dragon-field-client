import React from 'react';
import { SkeletonLine } from '../skeleton-line';

const SKELETON_COUNT = 6;

export const CategoriesLoading: React.FC = () => {
    return (
        <div
            role="status"
            aria-busy="true"
            aria-label="Загрузка категорий"
            className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
        >
            {Array.from({ length: SKELETON_COUNT }, (_, i) => (
                <SkeletonLine key={i} />
            ))}
        </div>
    );
};
