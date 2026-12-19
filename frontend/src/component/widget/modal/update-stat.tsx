import { useId } from 'react';
import { useGetRequest } from '@/lib/hook';
import { statService } from '@/service';
import type { Stat } from '@/model';
import { modeEnum } from '@/config';
import { StatForm } from '../form';

interface Props {
    statId: number;
    onClose: () => void;
    onSuccess?: (updated: Stat) => void;
}

export const UpdateStatModal = ({ statId, onClose, onSuccess }: Props) => {
    const titleId = useId();

    const { result: stat, loading } = useGetRequest<{ id: number }, Stat>({
        fetch: (d) => statService.get(d.id),
        params: { id: statId },
    });

    if (loading || !stat) {
        return (
            <div
                role="status"
                aria-live="polite"
                className="flex items-center justify-center py-10 text-text-secondary"
            >
                Загрузка…
            </div>
        );
    }

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="flex flex-col gap-4"
        >
            <h2 id={titleId} className="font-display text-lg sm:text-xl">
                Редактирование стата
            </h2>
            <StatForm
                mode={modeEnum.update}
                statId={stat.id}
                defaultValues={{
                    name: stat.name,
                    description: stat.description ?? '',
                    formula: stat.formula ?? '',
                }}
                onSuccess={onSuccess}
                onClose={onClose}
            />
        </div>
    );
};
