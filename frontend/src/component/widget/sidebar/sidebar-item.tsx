import * as React from 'react';
import { Hint, HintContent, HintTrigger } from '@/component/ui/hint';
import { cn } from '@/lib/func';

export interface SidebarItemProps {
    icon?: React.ReactNode;
    label: string;
    active?: boolean;
    onClick?: () => void;
    href?: string;
}

export const SidebarItem = ({
    icon,
    label,
    active = false,
    onClick,
    href,
}: SidebarItemProps) => {
    const className = cn(
        'relative flex h-11 w-11 items-center justify-center rounded-xl',
        'transition-colors duration-200',
        'outline-none focus-visible:ring-2 focus-visible:ring-dragon-magic',
        '2xl:h-12 2xl:w-12',
        active && 'bg-dragon/10 text-dragon-text-primary',
    );

    const initials = React.useMemo(
        () => label.trim().slice(0, 2).toUpperCase(),
        [label],
    );

    const content = (
        <>
            <span className="flex h-5 w-5 items-center justify-center" aria-hidden="true">
                {icon ?? (
                    <span className="text-md font-semibold leading-none tracking-tight">
                        {initials}
                    </span>
                )}
            </span>
            {active && (
                <span
                    className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r bg-dragon"
                    aria-hidden="true"
                />
            )}
        </>
    );

    return (
        <Hint className="w-fit" positioning={{ placement: 'right', gutter: '0px' }}>
            <HintTrigger>
                {href ? (
                    <a
                        href={href}
                        onClick={onClick}
                        aria-label={label}
                        aria-current={active ? 'page' : undefined}
                        className={className}
                    >
                        {content}
                    </a>
                ) : (
                    <div
                        onClick={onClick}
                        aria-label={label}
                        aria-current={active ? 'page' : undefined}
                        className={className}
                    >
                        {content}
                    </div>
                )}
            </HintTrigger>
            <HintContent>{label}</HintContent>
        </Hint>
    );
};
