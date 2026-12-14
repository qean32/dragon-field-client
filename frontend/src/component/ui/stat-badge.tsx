import { cn } from '@/lib/func';

interface Props {
    label: string;
    value: number;
    className?: string;
    format?: boolean;
}

export const StatBadge = ({ label, value, className, format = false }: Props) => (
    <div
        className={cn(
            'flex items-center gap-2 rounded-xl border border-border-hover bg-darkness px-3 py-2',
            className,
        )}
        aria-label={`${label}: ${value}`}
    >
        <span className="text-lg font-semibold tabular-nums text-platinum">
            {format ? value.toLocaleString('ru-RU') : value}
        </span>
        <span className="truncate text-xs text-text-secondary" aria-hidden="true">
            {label}
        </span>
    </div>
);
