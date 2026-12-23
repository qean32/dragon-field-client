import * as React from 'react';
import { useFormContext, useFormState } from 'react-hook-form';
import { cn } from '@/lib/func';

interface Props extends Omit<React.ComponentProps<'input'>, 'title'> {
    label?: string;
    name: string;
    noError?: boolean
}

export const TextInput = React.forwardRef<HTMLInputElement, Props>(
    ({ className, label, name, id: idProp, placeholder, noError = false, ...rest }, ref) => {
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

        const { ref: registerRef, ...registerProps } = register(name);

        return (
            <div className={cn('relative flex flex-col gap-1', className)}>
                {label && (
                    <label
                        htmlFor={id}
                        className="mb-0.5 text-sm font-semibold tracking-wide text-dragon-text-secondary sm:text-[14px]"
                    >
                        {label}
                    </label>
                )}

                <input
                    {...rest}
                    {...registerProps}
                    ref={(el) => {
                        registerRef(el);
                        if (typeof ref === 'function') ref(el);
                        else if (ref) ref.current = el;
                    }}
                    id={id}
                    placeholder={placeholder}
                    aria-invalid={textError ? true : undefined}
                    aria-describedby={textError ? `${id}-error` : undefined}
                    className={cn(
                        'w-full rounded-md px-3 py-2 text-sm outline-1 transition-colors',
                        'disabled:cursor-not-allowed disabled:opacity-50',
                        textError
                            ? 'outline-dragon'
                            : 'outline-platinum/50 focus:outline-dragon',
                    )}
                />

                {!noError && <div className="min-h-5">
                    <p
                        id={`${id}-error`}
                        className="text-xs text-dragon"
                        role={textError ? 'alert' : undefined}
                    >
                        {textError ?? '\u00A0'}
                    </p>
                </div>}
            </div>
        );
    },
);

TextInput.displayName = 'TextInput';
