import { cn } from '@/lib/func';

interface Props {
    id: string;                 // DOM id для label htmlFor
    statId: number;             // ID атрибута
    label: string;              // название атрибута
    formulaName?: string | null;
    description?: string;
    value: string;
    onChange: (value: string) => void;
    disabled?: boolean;
    isCalculated?: boolean;
    formula?: string | null;
}

export const AttributeInput = ({
    id,
    statId,
    label,
    formulaName,
    description,
    value,
    onChange,
    disabled = false,
    isCalculated = false,
    formula,
}: Props) => {
    return (
        <tr className={cn(disabled && 'opacity-50')} title={description}>
            <td className="w-12 border-b border-white/10 px-3 py-2 align-middle">
                <span className="block select-none text-center text-xs text-smoke-muted">
                    {statId}
                </span>
            </td>

            <td className="w-40 border-b border-white/10 px-3 py-2 align-middle">
                <label
                    htmlFor={id}
                    className="block truncate text-sm font-semibold text-white select-none"
                >
                    {label}
                </label>
            </td>

            <td className="border-b border-white/10 px-3 py-2 align-middle">
                <code
                    className={cn(
                        'block max-w-48 truncate rounded-md px-2 py-1 text-xs',
                        formulaName
                            ? 'bg-white/10 text-text-primary'
                            : 'text-smoke-muted',
                    )}
                    title={formulaName ?? undefined}
                >
                    {formulaName?.trim() ? formulaName : '—'}
                </code>
            </td>

            <td className="border-b border-white/10 px-3 py-2 align-middle">
                {isCalculated ? (
                    <div
                        id={id}
                        aria-readonly="true"
                        className="w-full cursor-default select-none text-center text-sm text-white"
                    >
                        {value || <span className="text-smoke-muted">Отсутствуют необходимые значения</span>}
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
                            'w-full rounded-md border border-white/20 bg-dark px-3 py-1.5 text-center text-sm text-white outline-none transition-colors',
                            'placeholder:text-smoke-muted',
                            'focus:border-dragon-magic',
                            'disabled:cursor-not-allowed',
                        )}
                    />
                )}
            </td>

            <td className="border-b border-white/10 bg-white/5 px-3 py-2 align-middle">
                <code
                    className={cn(
                        'block max-w-[18rem] truncate rounded-md px-2 py-1 text-xs',
                        formula
                            ? 'bg-white/10 text-text-primary'
                            : 'text-smoke-muted',
                    )}
                    title={formula ?? undefined}
                >
                    {formula?.trim() ? formula : '—'}
                </code>
            </td>
        </tr>
    );
};
