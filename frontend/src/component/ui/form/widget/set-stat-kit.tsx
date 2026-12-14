import * as React from 'react';
import { Select } from '@/component/ui';
import { statKitService } from '@/service';
import { useGetRequest } from '@/lib/hook';
import type { StatKitListResult } from '@/bindings/dfclient/pkg/service';
import type { optionInterface } from './option';

interface Props {
    name?: string;
    title?: string;
    className?: string;
    value?: number | null;
    defaultValue?: number | null;
    onChange?: (value: number) => void;
    disabled?: boolean;
    /** Лимит загружаемых наборов. По умолчанию 1000. */
    take?: number;
    enabled?: boolean;
}

const STABLE_PARAMS = {} as const;

export const StatKitSelect = ({
    name = 'statKitId',
    title = 'Набор статов',
    className,
    value,
    defaultValue,
    onChange,
    disabled = false,
    take = 1000,
    enabled = true,
}: Props) => {
    const { data, loading, error } = useGetRequest<unknown, StatKitListResult, void>({
        buildData: () => ({}),
        fetch: () => statKitService.list({ take }),
        params: undefined,
        enabled,
    });

    const options = React.useMemo<optionInterface[]>(
        () =>
            data?.statKits?.map((k) => ({
                value: k.id,
                label: k.name,
            })) ?? [],
        [data],
    );

    const anyLabel = loading
        ? 'Загрузка...'
        : error
            ? 'Ошибка загрузки'
            : 'Без набора';

    return (
        <Select
            icon={
                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
            }
            name={name}
            title={title}
            options={options}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            anyLabel={anyLabel}
            className={className}
            disabled={disabled || loading || !!error}
        />
    );
};
