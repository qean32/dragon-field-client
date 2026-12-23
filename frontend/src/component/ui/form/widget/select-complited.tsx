import * as React from 'react';
import { LogoIcon } from '@/assets/icon';
import { MultipleSelect } from '../select';
import { OptionItem } from '../select/option';
import { useAttributes } from '@/store';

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

export const SelectComplitedPatterns = ({
    name,
    className,
    value,
    defaultValue,
    onChange,
    icon = DEFAULT_ICON,
    title = 'Заполненные наборы',
    disabled = false,
}: Props) => {
    const { complitedPatterns, loading } = useAttributes();

    const options = React.useMemo<OptionItem[]>(
        () =>
            complitedPatterns?.map((pattern) => ({
                value: pattern.id,
                label: pattern.attributePattern?.name ?? `Набор #${pattern.id}`,
            })) ?? [],
        [complitedPatterns],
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
            disabled={disabled || loading || isEmpty}
        />
    );
};
