import * as React from 'react';
import { useFormContext, useFormState } from 'react-hook-form';
import { cn } from '@/lib/func';

interface Props extends Omit<React.ComponentProps<'input'>, 'title'> {
    label?: string;
    name: string;
    noError?: boolean;
}

export const TextInput = ({
    className,
    label,
    name,
    id: idProp,
    placeholder,
    noError = false,
    ref,
    ...rest
}: Props) => {
    const autoId = React.useId();
    const id = idProp ?? autoId;
    const { register, control } = useFormContext();
    const { errors } = useFormState({ control, name });

    const error = name.split('.').reduce<unknown>((acc, key) => {
        if (acc && typeof acc === 'object' && key in acc) {
            return (acc as Record<string, unknown>)[key];
        }
        return undefined;
    }, errors) as { message?: string } | undefined;

    const textError = error?.message;

    return (
        <div className={cn('relative flex flex-col gap-1.5', className)}>
            {label && (
                <label
                    htmlFor={id}
                    className="mb-0.5 text-sm font-semibold tracking-wide text-text-secondary sm:text-[14px] select-none"
                >
                    {label}
                </label>
            )}

            <div className="relative">
                <input
                    {...rest}
                    {...register(name)}
                    id={id}
                    placeholder={placeholder}
                    aria-invalid={textError ? true : undefined}
                    aria-describedby={textError ? `${id}-error` : undefined}
                    className={cn(
                        'w-full rounded-md px-3.5 py-2.5 text-sm transition-all duration-200',
                        'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-dark-muted',
                        'focus:outline-none focus-visible:outline-none',
                        'bg-dark-primary',
                        textError && 'border-dragon',
                        'placeholder:text-text-muted/60',
                    )}
                />
            </div>

            {!noError && (
                <div className="min-h-[1.2rem]">
                    <p
                        id={`${id}-error`}
                        className="text-xs text-dragon/90 leading-none"
                        role={textError ? 'alert' : undefined}
                    >
                        {textError ?? '\u00A0'}
                    </p>
                </div>
            )}
        </div>
    );
};

TextInput.displayName = 'TextInput';
