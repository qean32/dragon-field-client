import { cn } from '@/lib/func';
import { CloseIcon } from '@/assets/icon';
import type { ReactNode } from 'react';

interface DialogShellProps {
    titleId: string;
    title: string;
    descriptionId?: string;
    description?: ReactNode;
    className?: string;
    children: ReactNode;
    onClose?: () => void;
    showClose?: boolean;
}

export function DialogShell({
    titleId,
    title,
    descriptionId,
    description,
    className = 'flex flex-col gap-4 flex-1',
    children,
    onClose,
    showClose = true,
}: DialogShellProps) {
    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={description ? descriptionId : undefined}
            className={cn(className)}
        >
            <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                    <h2
                        id={titleId}
                        className="font-display text-lg sm:text-xl text-platinum"
                    >
                        {title}
                    </h2>
                    {showClose && onClose && <CloseIcon onClick={onClose} />}
                </div>
                {description && (
                    <p
                        id={descriptionId}
                        className="text-sm text-text-secondary leading-relaxed"
                    >
                        {description}
                    </p>
                )}
                <div className="h-px bg-dark-border mx-0 -mt-1 mb-3" />
            </div>
            {children}
        </div>
    );
}
