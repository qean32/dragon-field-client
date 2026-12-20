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
        <>
            <div
                className="flex items-stretch"
                title={description}
            >
                <label
                    htmlFor={id}
                    className={cn(
                        'flex min-h-11 w-40 shrink-0 items-center justify-between gap-2 rounded-xl bg-dark-card px-4 text-sm font-semibold text-white',
                        'select-none',
                    )}
                >
                    <span className="truncate">{label}</span>
                </label>

                <div className="h-3 w-4 shrink-0 self-center bg-dark-card" />

                {isCalculated ? (
                    <div
                        id={id}
                        aria-readonly="true"
                        className={cn(
                            'flex min-h-10 flex-1 items-center rounded-xl bg-dark-card px-4 text-sm text-white',
                            'cursor-default select-none',
                        )}
                    >
                        {value || <span className="text-smoke-muted">—</span>}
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
                            'min-h-11 flex-1 rounded-xl bg-dark-card px-4 text-sm text-white outline-none',
                            'placeholder:text-smoke-muted',
                            'focus:ring-2 focus:ring-dragon-magic/40',
                            'disabled:cursor-not-allowed disabled:opacity-50',
                        )}
                    />
                )}
            </div>
            {isCalculated && (
                <span className="shrink-0 w-fit rounded-md bg-dragon-soft px-1.5 py-0.5 text-[10px] font-normal text-magic-light">
                    по формуле
                </span>
            )}
        </>
    );
};
