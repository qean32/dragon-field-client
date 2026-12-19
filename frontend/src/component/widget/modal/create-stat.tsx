import { useId } from 'react';
import type { Stat } from '@/model';
import { modeEnum } from '@/config';
import { StatForm } from '../form';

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
            <h2 id={titleId} className="font-display text-lg sm:text-xl">
                Новый стат
            </h2>
            <StatForm
                mode={modeEnum.create}
                onSuccess={onSuccess}
                onClose={onClose}
            />
        </div>
    );
};
