import { SubCategoryForm } from "@/component/widget/form/modal/subcategory-form";
import type { SubCategory } from "@/model";

interface Props {
    categoryId: number;
    categoryName?: string;
    onClose: () => void;
    onSuccess?: (created: SubCategory) => void;
}

export const CreateSubCategoryModal = ({
    categoryId,
    categoryName,
    onClose,
    onSuccess,
}: Props) => (
    <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
            <h2 className="font-display text-lg sm:text-xl">
                Новая подкатегория
            </h2>
            {categoryName && (
                <p className="text-sm text-text-secondary">
                    В категории «{categoryName}»
                </p>
            )}
        </div>
        <SubCategoryForm
            categoryId={categoryId}
            onClose={onClose}
            onSuccess={onSuccess}
        />
    </div>
);
