import { useId } from 'react';
import { TagForm } from '@/component/widget/form/modal/tag';
import type { Tag } from '@/model';

interface Props {
    onClose: () => void;
    onSuccess?: (created: Tag) => void;
}

export const CreateTagModal = ({ onClose, onSuccess }: Props) => {
    const titleId = useId();

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="flex flex-col gap-4"
        >
            <h2
                id={titleId}
                className="font-display text-lg sm:text-xl"
            >
                Новый тэг
            </h2>
            <TagForm onClose={onClose} onSuccess={onSuccess} />
        </div>
    );
};
