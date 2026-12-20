import { cn } from '@/lib/func';
import type { ReactNode } from 'react';

interface DialogShellProps {
    titleId: string;
    title: string;
    descriptionId?: string;
    description?: ReactNode;
    className?: string;
    children: ReactNode;
}

export function DialogShell({
    titleId,
    title,
    descriptionId,
    description,
    className = 'flex flex-col gap-4',
    children,
}: DialogShellProps) {
    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={description ? descriptionId : undefined}
            className={cn(className, "flex-1")}
        >
            <div className="flex flex-col gap-1 flex-1">
                <h2
                    id={titleId}
                    className="font-display text-lg sm:text-xl"
                >
                    {title}
                </h2>
                {description && (
                    <p
                        id={descriptionId}
                        className="text-sm text-text-secondary"
                    >
                        {description}
                    </p>
                )}
            </div>
            {children}
        </div>
    );
}
