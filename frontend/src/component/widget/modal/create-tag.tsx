import { TagForm } from "@/component/widget/form/modal/tag";
import type { Tag } from "@/model";

interface Props {
    onClose: () => void;
    onSuccess?: (created: Tag) => void;
}

export const CreateTagModal = ({ onClose, onSuccess }: Props) => (
    <div className="flex flex-col gap-4">
        <h2 className="font-display text-lg sm:text-xl">Новый тэг</h2>
        <TagForm onClose={onClose} onSuccess={onSuccess} />
    </div>
);
