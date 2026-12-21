import { Skeleton } from '../skeleton';

const SKELETON_COUNT = 6;

export const ComplitedPatternLoading = () => (
    <div
        role="status"
        aria-busy="true"
        aria-label="Загрузка заполненных наборов"
        className="contents"
    >
        {Array.from({ length: SKELETON_COUNT }, (_, i) => (
            <div
                key={i}
                aria-hidden="true"
                className="overflow-hidden rounded-2xl border border-border-hover bg-darkness"
            >
                <div className="flex items-center gap-3 border-b border-border-hover/60 px-5 py-4">
                    <Skeleton h="2.75rem" w="2.75rem" className="shrink-0 rounded-xl" />
                    <div className="flex-1 space-y-2">
                        <Skeleton h="1rem" w="7rem" className="rounded-md" />
                        <Skeleton h="0.75rem" w="5rem" className="rounded-md" />
                    </div>
                </div>
                <div className="space-y-2 p-4">
                    <Skeleton h="0.75rem" w="100%" className="rounded-md" />
                    <Skeleton h="0.75rem" w="75%" className="rounded-md" />
                    <Skeleton h="0.75rem" w="50%" className="rounded-md" />
                </div>
            </div>
        ))}
    </div>
);
