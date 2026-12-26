import * as React from 'react';
import { useController, useFormContext } from 'react-hook-form';
import { Select } from '@/component/ui';
import { OptionItem } from '../select/option';
import { GridIcon } from '@/assets/icon';
import { useAttributes } from '@/store';

interface Props {
    name?: string;
    title?: string;
    className?: string;
    value?: number | null;
    defaultValue?: number | null;
    onChange?: (value: number) => void;
    disabled?: boolean;
    take?: number;
    enabled?: boolean;
}

export const SelectAttributePattern = ({
    name = 'AttributePatternId',
    title = 'Набор атрибутов',
    className,
    value,
    defaultValue,
    onChange,
    disabled = false,
    take = 1000,
    enabled = true,
}: Props) => {
    const { attributePatterns } = useAttributes();

    const formContext = useFormContext();
    const controller = formContext ? useController({ name }) : null;

    const options = React.useMemo<OptionItem[]>(
        () =>
            attributePatterns?.map((k) => ({
                value: k.id,
                label: k.name,
            })) ?? [],
        [attributePatterns],
    );

    const resolvedValue = React.useMemo(() => {
        if (value !== undefined) return value;
        if (controller) return controller.field.value ?? defaultValue ?? null;
        return defaultValue ?? null;
    }, [value, controller, defaultValue]);

    const handleChange = (next: number) => {
        if (controller) {
            controller.field.onChange(next);
        }
        onChange?.(next);
    };

    return (
        <Select
            icon={<GridIcon aria-hidden="true" />}
            name={name}
            title={title}
            options={options}
            value={resolvedValue}
            defaultValue={defaultValue}
            onChange={handleChange}
            className={className}
            disabled={disabled}
        />
    );
};
