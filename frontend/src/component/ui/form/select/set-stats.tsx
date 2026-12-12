import React from 'react';
import { MultipleSelect } from './multiple-select';
import { LogoIcon } from '@/assets/icon';
import { useStat } from '@/lib/hook';

interface Props {
    name: string;
    className?: string;
    value?: number[];
    defaultValue?: number[];
    onChange?: (values: number[]) => void;
    icon?: React.ReactNode;
    title?: string;
}

export const SetStats = ({
    name,
    className,
    value,
    defaultValue,
    onChange,
    icon = <LogoIcon />,
    title = 'Статы',
}: Props) => {
    const { stats } = useStat();

    const options = React.useMemo(
        () =>
            stats?.map((stat) => ({
                value: stat.id,
                label: stat.name,
            })),
        [stats],
    );

    return (
        <MultipleSelect
            name={name}
            options={options ?? []}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            icon={icon}
            title={title}
            className={className}
        />
    );
};
