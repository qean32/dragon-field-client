import { LogoIcon } from "@/assets/icon";
import { Select } from "@/component/ui";
import { useCategories } from "@/store";
import { useEffect, useMemo } from "react";
import { useFormContext } from "react-hook-form";

type Props = {};

export function SubCategorySelect({ }: Props) {
    const { categories } = useCategories();
    const { watch, setValue, getValues } = useFormContext();

    const categoryId = watch("categoryId");
    const subCategoryId = watch("subCategoryId");

    const subCategories = useMemo(() => {
        if (!categories || categoryId == null) return [];
        const cat = categories.find((c) => c.id === categoryId);
        return cat?.subCategories ?? [];
    }, [categories, categoryId]);

    useEffect(() => {
        const currentSub = getValues("subCategoryId");

        if (categoryId == null) {
            if (currentSub != null) {
                setValue("subCategoryId", undefined, {
                    shouldValidate: true,
                    shouldDirty: true,
                });
            }
            return;
        }

        if (
            currentSub != null &&
            !subCategories.some((s) => Number(s.id) === Number(currentSub))
        ) {
            setValue("subCategoryId", undefined, {
                shouldValidate: true,
                shouldDirty: true,
            });
        }
    }, [categoryId, subCategories, setValue, getValues]);

    const subCategoryValue =
        subCategoryId == null || subCategoryId === ""
            ? undefined
            : String(subCategoryId);

    return (
        <Select
            key={categoryId ?? 'none'}
            icon={<LogoIcon />}
            title={"Под-Категория"}
            options={subCategories.map((item) => ({
                value: item.id,
                label: item.name,
            }))}
            name={"subCategoryId"}
            value={subCategoryValue}
            anyLabel={"Любая"}
        />
    );
}
