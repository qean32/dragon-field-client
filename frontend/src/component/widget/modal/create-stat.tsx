import { useId } from 'react';
import { StatForm } from '@/component/widget/form/modal/stat';
import type { Stat } from '@/model';

interface Props {
    onClose: () => void;
    onSuccess?: (created: Stat) => void;
}

export const CreateStatModal = ({ onClose, onSuccess }: Props) => {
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
                Новый стат
            </h2>
            <StatForm onClose={onClose} onSuccess={onSuccess} />
        </div>
    );
};
