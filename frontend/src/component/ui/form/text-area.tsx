import * as React from 'react';
import { useFormContext } from 'react-hook-form';
import { cn } from '@/lib/func';
import { Title } from '../title';

interface Props {
    className?: string;
    title: string;
    name: string;
    placeholder?: string;
    disabled?: boolean;
    rows?: number;
}

export const TextArea: React.FC<Props> = ({
    className,
    title,
    name,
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
        <div>
            <label htmlFor={id}>
                <Title size="sm">{title}</Title>
            </label>
            <div className="relative mt-3">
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
                        'min-h-50 w-full resize-y rounded-md bg-dark p-4 text-sm',
                        'outline-none transition-colors',
                        'focus:ring-2 focus:ring-dragon-magic/40',
                        'disabled:cursor-not-allowed disabled:opacity-50',
                        textError && 'ring-2 ring-dragon',
                        className,
                    )}
                />
            </div>

            <p
                id={`${id}-error`}
                role={textError ? 'alert' : undefined}
                className="min-h-5 text-xs text-dragon"
            >
                {textError ?? '\u00A0'}
            </p>
        </div>
    );
};
