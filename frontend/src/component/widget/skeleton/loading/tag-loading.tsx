import { Skeleton } from '../skeleton';

const SKELETON_COUNT = 8;

export const TagLoading = () => (
    <div
        role="status"
        aria-busy="true"
        aria-label="Загрузка тэгов"
        className="contents"
    >
        {Array.from({ length: SKELETON_COUNT }, (_, i) => (
            <div
                key={i}
                aria-hidden="true"
                className="flex items-center gap-3 rounded-2xl border border-border-hover bg-darkness px-5 py-4"
            >
                <Skeleton h="2.5rem" w="2.5rem" className="shrink-0 rounded-xl" />
                <div className="flex-1 space-y-2">
                    <Skeleton h="1rem" w="8rem" className="rounded-md" />
                    <Skeleton h="0.75rem" w="4rem" className="rounded-md" />
                </div>
            </div>
        ))}
    </div>
);
