export const StatKitLoading = () => (
    <>
        {Array.from({ length: 6 }).map((_, i) => (
            <div
                key={i}
                className="overflow-hidden rounded-2xl border border-border-hover bg-darkness animate-pulse"
            >
                <div className="flex items-center gap-3 border-b border-border-hover/60 px-5 py-4">
                    <div className="h-11 w-11 rounded-xl bg-dark-primary/60" />
                    <div className="flex-1 space-y-2">
                        <div className="h-4 w-28 rounded bg-dark-primary/60" />
                        <div className="h-3 w-20 rounded bg-dark-primary/40" />
                    </div>
                </div>
                <div className="space-y-2 p-4">
                    <div className="h-3 w-full rounded bg-dark-primary/30" />
                    <div className="h-3 w-3/4 rounded bg-dark-primary/30" />
                    <div className="h-3 w-1/2 rounded bg-dark-primary/30" />
                </div>
            </div>
        ))}
    </>
);
