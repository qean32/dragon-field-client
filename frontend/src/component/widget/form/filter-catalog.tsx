import { useEffect } from "react";
import { useWatch } from "react-hook-form";
import { cn } from "@/lib/func";
import { LogoIcon, ThreePointIcon } from "@/assets/icon";
import { HiddenButton, Search, Select, SetTags, Title } from "@/component/ui";
import { useMyForm } from "@/lib/hook";
import { filterFormSchema, filterSchema } from "@/model";
import { FormProvider } from "react-hook-form";
import { SubCategorySelect } from "@/component/ui/form/widget/subcategory-select";
import { useCategories } from "@/store";

interface Props {
    className?: string;
    onChange?: (values: filterFormSchema) => void;
}

export const FilterCatalog = ({ className, onChange }: Props) => {
    const { form, clear } = useMyForm<filterFormSchema>(
        filterSchema,
        () => { },
        () => { },
    );
    const { categories } = useCategories()

    const values = useWatch({ control: form.control });

    useEffect(() => {
        onChange?.(values as filterFormSchema);
    }, [values, onChange]);

    return (
        <FormProvider {...form}>
            <form onSubmit={form.handleSubmit(() => { })}>
                <aside
                    className={cn(
                        'flex w-full flex-col rounded-2xl bg-darkness px-5 pt-5 pb-8 gap-5',
                        'sm:w-74 2xl:w-86',
                        className,
                    )}
                >
                    <div className="flex items-center justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2">
                            <ThreePointIcon className="w-5 shrink-0 translate-y-1 rotate-90" />
                            <Title size="sm" className="mt-0 truncate">Фильтры</Title>
                        </div>
                        <HiddenButton onClick={() => clear()} className="shrink-0">
                            Сбросить
                        </HiddenButton>
                    </div>

                    <Search name="search" />
                    <SetTags name="tags" />
                    <Select
                        icon={<LogoIcon />}
                        title="Категория"
                        options={categories ? categories?.map(item => {
                            return {
                                value: item.id,
                                label: item.name
                            }
                        }) : []}
                        name="categoryId"
                    />
                    <SubCategorySelect />
                </aside>
            </form>
        </FormProvider>
    );
};
