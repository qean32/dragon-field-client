import React from "react";
import { cn } from "@/lib/func";

interface Props {
    value: string;
    setValue: (value: string) => void;
    placeholder?: string;
    className?: string;
    /**
     * Задержка дебаунса в мс. 0 (по умолчанию) — без дебаунса,
     * setValue вызывается на каждый символ.
     */
    debounceMs?: number;
    disabled?: boolean;
    type?: "text" | "search";
}

export const ControlledSearch: React.FC<Props> = ({
    setValue,
    value,
    placeholder = "Поиск...",
    className,
    debounceMs = 0,
    disabled = false,
    type = "search",
}) => {
    // Локальное состояние — то, что видит пользователь.
    // Нужно, чтобы инпут не «тормозил» при дебаунсе.
    const [local, setLocal] = React.useState(value);

    // Синхронизация, если value меняется извне (сброс, автозаполнение).
    React.useEffect(() => {
        setLocal(value);
    }, [value]);

    // Дебаунс: сообщаем наружу значение с задержкой.
    React.useEffect(() => {
        if (debounceMs <= 0) return;
        const timer = setTimeout(() => setValue(local), debounceMs);
        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [local, debounceMs]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const next = e.target.value;
        setLocal(next);
        // Без дебаунса — сразу наружу.
        if (debounceMs <= 0) setValue(next);
    };

    return (
        <input
            type={type}
            value={local}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled}
            className={cn(
                "w-full rounded-lg border border-transparent bg-darkness px-3 py-2 text-sm",
                "text-dragon-text-primary placeholder:text-dragon-text-secondary",
                "outline-none transition-colors",
                "focus:border-border-hover focus:ring-1 focus:ring-platinum/30",
                "disabled:cursor-not-allowed disabled:opacity-50",
                className
            )}
            onClick={(e) => e.stopPropagation()}
        />
    );
};
