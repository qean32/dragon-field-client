import { cn } from '@/lib/func';

interface Props {
    id: string;
    label: string;
    description?: string;
    value: string;
    onChange: (value: string) => void;
    disabled?: boolean;
    isCalculated?: boolean;
}

export const AttributeInput = ({
    id,
    label,
    description,
    value,
    onChange,
    disabled = false,
    isCalculated = false,
}: Props) => {
    return (
        <div className="flex flex-col gap-1.5">
            <div
                className={cn(
                    'flex min-h-11 w-full items-stretch overflow-hidden rounded-xl bg-dark-card',
                    disabled && 'opacity-50',
                )}
                title={description}
            >
                <label
                    htmlFor={id}
                    className={cn(
                        'flex w-28 shrink-0 select-none items-center justify-center px-3 text-sm font-semibold text-white sm:w-36',
                    )}
                >
                    <span className="truncate">{label}</span>
                </label>

                <span
                    className="my-2 w-px shrink-0 bg-dragon"
                    aria-hidden="true"
                />

                <div className="flex min-w-0 flex-1 items-center justify-center px-4">
                    {isCalculated ? (
                        <div
                            id={id}
                            aria-readonly="true"
                            className="w-full cursor-default select-none pb-0.5 text-center text-sm text-white"
                        >
                            {value || (
                                <span className="text-smoke-muted">—</span>
                            )}
                        </div>
                    ) : (
                        <input
                            id={id}
                            type="text"
                            inputMode="decimal"
                            placeholder="—"
                            value={value}
                            onChange={(e) => onChange(e.target.value)}
                            disabled={disabled}
                            aria-label={label}
                            className={cn(
                                'w-full border-b border-white/80 bg-transparent pb-0.5 text-center text-sm text-white outline-none',
                                'placeholder:text-smoke-muted',
                                'focus:border-dragon-magic',
                                'disabled:cursor-not-allowed',
                            )}
                        />
                    )}
                </div>
            </div>

            {isCalculated && (
                <span className="w-fit rounded-md bg-dragon-soft px-1.5 py-0.5 text-[10px] font-normal text-magic-light">
                    по формуле
                </span>
            )}
        </div>
    );
};
