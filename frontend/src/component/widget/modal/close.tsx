import { CrossIcon } from '@/assets/icon';
import { cn } from '@/lib/func';

interface CloseButtonProps {
    onClick: () => void;
    className?: string;
    ariaLabel?: string;
}

export function Close({
    onClick,
    className,
    ariaLabel = 'Закрыть',
}: CloseButtonProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={ariaLabel}
            className={cn(
                'p-1.5 rounded-md text-text-secondary hover:text-platinum hover:bg-dragon duration-300 transition-colors',
                className,
            )}
        >
            <CrossIcon className='h-4 w-4' />
        </button>
    );
}
