export const StatBadge = ({
    label,
    value,
}: {
    label: string;
    value: number;
}) => (
    <div className="flex items-center gap-2 rounded-xl border border-border-hover bg-darkness px-3 py-2">
        <span className="text-lg font-semibold tabular-nums text-platinum">
            {value}
        </span>
        <span className="text-xs text-text-secondary">{label}</span>
    </div>
);
