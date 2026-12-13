import React from "react";
import { cn } from "@/lib/func";

interface ErrorStateProps {
    className?: string;
    title?: string;
    message: string;
    onRetry?: () => void;
    retryLabel?: string;
}

export const ErrorNotification: React.FC<ErrorStateProps> = ({
    className,
    title,
    message,
    onRetry = window.location.reload,
    retryLabel = "Повторить",
}) => (
    <div
        className={cn(
            "py-10 text-center",
            className,
        )}
    >
        {title && (
            <h1 className="text-xl font-semibold text-platinum">
                {title}
            </h1>
        )}
        <div className="mt-8 flex flex-col items-center gap-3">
            <p className="text-dragon">{message}</p>
            <button
                onClick={onRetry}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-dragon-text-primary outline-2 outline-dragon/70 hover:bg-dragon/10"
            >
                {retryLabel}
            </button>
        </div>
    </div>
);
