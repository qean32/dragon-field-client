import { Logo } from '@/component/ui';
import { cn } from '@/lib/func';

interface ToastProps {
    t: { id: string; visible: boolean };
    message: string;
    className?: string;
}

export const Toast = ({ t, message, className }: ToastProps) => (
    <div
        role="status"
        className={cn(
            t.visible ? 'animate-enter' : 'animate-leave',
            'pointer-events-auto z-50 flex w-fit max-w-[calc(100vw-2rem)] items-center gap-3',
            'rounded-lg bg-dark p-3 shadow-lg sm:max-w-md sm:p-4',
            className,
        )}
    >
        <Logo size="icon-md" className="shrink-0" />
        <p className="min-w-0 flex-1 break-words text-sm font-medium text-platinum">
            {message}
        </p>
    </div>
);
