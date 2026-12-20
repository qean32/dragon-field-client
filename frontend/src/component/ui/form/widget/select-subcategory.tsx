import * as React from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import { LogoIcon } from '@/assets/icon';
import { Select } from '@/component/ui';
import { useCategories } from '@/store';

interface Props {
    name?: string;
    categoryName?: string;
    title?: string;
    className?: string;
    disabled?: boolean;
}

export function SelectSubCategory({
    name = 'subCategoryId',
    categoryName = 'categoryId',
    title = 'Подкатегория',
    className,
    disabled = false,
}: Props) {
    const { categories, loading } = useCategories();
    const { control, setValue } = useFormContext();

    const [categoryId, subCategoryId] = useWatch({
        control,
        name: [categoryName, name],
    }) as [number | string | null | undefined, number | string | null | undefined];
    console.log(categoryId, subCategoryId, categories)

    const subCategories = React.useMemo(() => {
        if (!categories || categoryId == null) return [];
        const cat = categories.find((c) => Number(c.id) === Number(categoryId));
        return cat?.subCategories ?? [];
    }, [categories, categoryId]);

    React.useEffect(() => {
        if (categoryId == null) {
            if (subCategoryId != null) {
                setValue(name, null, { shouldValidate: true, shouldDirty: true });
            }
            return;
        }

        if (
            subCategoryId != null &&
            !subCategories.some((s) => Number(s.id) === Number(subCategoryId))
        ) {
            setValue(name, null, { shouldValidate: true, shouldDirty: true });
        }
    }, [categoryId, subCategoryId, subCategories, setValue, name]);

    const options = React.useMemo(
        () =>
            subCategories.map((item) => ({
                value: item.id,
                label: item.name,
            })),
        [subCategories],
    );

    const value = subCategoryId == null || subCategoryId === '' ? '' : String(subCategoryId);
    const isEmpty = !loading && options.length === 0;

    return (
        <Select
            icon={<LogoIcon />}
            title={title}
            options={options}
            name={name}
            value={value}
            anyLabel={categoryId == null ? 'Сначала выберите категорию' : 'Любая'}
            className={className}
            disabled={disabled || loading || categoryId == null || isEmpty}
        />
    );
}
