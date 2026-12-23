import * as React from 'react';
import { LogoIcon } from '@/assets/icon';
import { useTags } from '@/store';
import { MultipleSelect } from '../select';
import { OptionItem } from '../select/option';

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

export const SelectTags = ({
    name,
    className,
    value,
    defaultValue,
    onChange,
    icon = DEFAULT_ICON,
    title = 'Теги',
    disabled = false,
}: Props) => {
    const { tags, loading } = useTags();

    const options = React.useMemo<OptionItem[]>(
        () =>
            (tags ?? []).map((tag) => ({
                value: tag.id,
                label: tag.name,
            })),
        [tags],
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
