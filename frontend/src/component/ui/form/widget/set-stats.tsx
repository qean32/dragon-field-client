import * as React from 'react';
import { MultipleSelect } from './multiple-select';
import { LogoIcon } from '@/assets/icon';
import { useStats } from '@/store';
import type { optionInterface } from './option';

interface Props {
    name: string;
    className?: string;
    value?: number[];
    defaultValue?: number[];
    onChange?: (values: number[]) => void;
    icon?: React.ReactNode;
    title?: string;
    disabled?: boolean;
}

const DEFAULT_ICON = <LogoIcon />;

export const SetStats = ({
    name,
    className,
    value,
    defaultValue,
    onChange,
    icon = DEFAULT_ICON,
    title = 'Статы',
    disabled = false,
}: Props) => {
    const { stats, loading, error } = useStats();

    const options = React.useMemo<optionInterface[]>(
        () =>
            stats?.map((stat) => ({
                value: stat.id,
                label: stat.name,
            })) ?? [],
        [stats],
    );

    const isEmpty = !loading && options.length === 0;

    return (
        <MultipleSelect
            name={name}
            options={options}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            icon={icon}
            title={title}
            className={className}
            disabled={disabled || loading || !!error || isEmpty}
        />
    );
};
