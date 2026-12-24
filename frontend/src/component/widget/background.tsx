import { cn } from '@/lib/func';

interface Props {
    className?: string;
}

export const Background = ({ className }: Props) => (
    <div
        className={cn(
            'pointer-events-none absolute inset-0 z-0 overflow-hidden',
            className,
        )}
        aria-hidden="true"
    >
        {/* Свечение */}
        <div
            className="absolute left-1/2 top-0 h-150 w-150 -translate-x-1/2 rounded-full bg-dragon-magic/15 blur-[120px]"
            aria-hidden="true"
        />
    </div>
);
