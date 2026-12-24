import { useId } from 'react';
import { TagForm } from '@/component/widget/form/modal/tag';
import type { Tag } from '@/model';
import { DialogShell } from '@/component/core';

interface Props {
    onClose: () => void;
    onSuccess?: (created: Tag) => void;
}

export const CreateTagModal = ({ onClose, onSuccess }: Props) => {
    const titleId = useId();

    return (
        <DialogShell titleId={titleId} title="Новый тэг" onClose={onClose}>
            <TagForm onClose={onClose} onSuccess={onSuccess} />
        </DialogShell>
    );
};
