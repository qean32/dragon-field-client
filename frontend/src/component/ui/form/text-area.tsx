import * as React from 'react';
import { useFormContext } from 'react-hook-form';
import { cn } from '@/lib/func';

interface Props {
    className?: string;
    label: string;
    onError?: boolean
    name: string;
    placeholder?: string;
    disabled?: boolean;
    rows?: number;
}

export const TextArea: React.FC<Props> = ({
    className,
    label,
    name,
    onError = false,
    placeholder = '...',
    disabled = false,
    rows = 6,
}) => {
    const {
        register,
        formState: { errors },
    } = useFormContext();

    const error = errors[name];
    const textError = typeof error?.message === 'string' ? error.message : undefined;
    const id = React.useId();

    return (
        <div className="flex flex-col gap-1.5">
            <label htmlFor={id} className="text-sm font-semibold tracking-wide text-text-secondary select-none">
                {label}
            </label>
            <div className="relative">
                <textarea
                    id={id}
                    {...register(name)}
                    rows={rows}
                    placeholder={placeholder}
                    disabled={disabled}
                    aria-invalid={textError ? true : undefined}
                    aria-describedby={textError ? `${id}-error` : undefined}
                    spellCheck={false}
                    className={cn(
                        'min-h-25 w-full resize-y rounded-xl bg-dark-primary p-3.5 text-sm',
                        'transition-[border-color,background-color] duration-200',
                        'focus:outline-none focus-visible:outline-none',
                        'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-dark-muted',
                        textError && 'border-dragon',
                        'placeholder:text-text-muted/60',
                        className,
                    )}
                />
            </div>

            {!onError && <p
                id={`${id}-error`}
                role={textError ? 'alert' : undefined}
                className="min-h-[1.2rem] text-xs text-dragon/90 leading-none"
            >
                {textError ?? '\u00A0'}
            </p>}
        </div>
    );
};
