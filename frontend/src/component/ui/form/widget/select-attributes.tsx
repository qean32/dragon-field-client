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

export const SelectAttributes = ({
    name,
    className,
    value,
    defaultValue,
    onChange,
    icon = DEFAULT_ICON,
    title = 'Статы',
    disabled = false,
}: Props) => {
    const { attributes, loading } = useAttributes();

    const options = React.useMemo<OptionItem[]>(
        () =>
            attributes?.map((attribute) => ({
                value: attribute.id,
                label: attribute.name,
            })) ?? [],
        [attributes],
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
