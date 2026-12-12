export const TagLoading = () => (
    <>
        {Array.from({ length: 8 }).map((_, i) => (
            <div
                key={i}
                className="flex items-center gap-3 rounded-2xl border border-border-hover bg-darkness px-5 py-4 animate-pulse"
            >
                <div className="h-10 w-10 shrink-0 rounded-xl bg-dark-primary/60" />
                <div className="flex-1 space-y-2">
                    <div className="h-4 w-32 rounded bg-dark-primary/60" />
                    <div className="h-3 w-16 rounded bg-dark-primary/40" />
                </div>
            </div>
        ))}
    </>
);
