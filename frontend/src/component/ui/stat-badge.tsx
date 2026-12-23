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
            'inline-flex items-center gap-2.5 rounded-md border border-border-hover/70 bg-darkness/80 px-3.5 py-2 shadow-sm backdrop-blur-sm transition-colors hover:border-border-hover',
            className,
        )}
        aria-label={`${label}: ${value}`}
    >
        <span className="text-lg font-semibold leading-none tabular-nums text-platinum">
            {format ? value.toLocaleString('ru-RU') : value}
        </span>
        <span
            className="truncate text-xs font-medium uppercase tracking-wide text-text-secondary"
            aria-hidden="true"
        >
            {label}
        </span>
    </div>
);
