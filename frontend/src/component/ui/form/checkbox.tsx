import * as React from 'react';
import { cn } from '@/lib/func';

interface CheckboxProps extends Omit<React.ComponentProps<'input'>, 'type'> {
    title: React.ReactNode;
    className?: string;
    /** Класс для кастомного чекбокса (span). */
    boxClassName?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
    ({ title, className, boxClassName, id: idProp, disabled, ...rest }, ref) => {
        const autoId = React.useId();
        const id = idProp ?? autoId;

        return (
            <div
                className={cn(
                    'flex items-start gap-2',
                    disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
                    className,
                )}
            >
                <input
                    ref={ref}
                    id={id}
                    type="checkbox"
                    className="peer sr-only"
                    disabled={disabled}
                    {...rest}
                />
                <label
                    htmlFor={id}
                    className={cn(
                        'flex select-none items-start gap-2 text-[11px] text-justify sm:text-xs 2xl:text-sm',
                        disabled ? 'cursor-not-allowed' : 'cursor-pointer',
                    )}
                >
                    <span
                        aria-hidden="true"
                        className={cn(
                            'checkbox-pop-label-span mt-0.5 shrink-0',
                            'peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-platinum',
                            boxClassName,
                        )}
                    />
                    <span className="min-w-0 flex-1">{title}</span>
                </label>
            </div>
        );
    },
);

Checkbox.displayName = 'Checkbox';
