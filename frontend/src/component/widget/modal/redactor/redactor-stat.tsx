import { useId } from 'react';
import { useGetRequest } from '@/lib/hook';
import { statService } from '@/service';
import type { Stat } from '@/model';
import { modeEnum } from '@/config';
import { StatForm } from '../../form';

type Mode = (typeof modeEnum)['create'] | (typeof modeEnum)['update'];

interface Props {
    mode: Mode;
    onClose: () => void;
    onSuccess?: (stat: Stat) => void;
    statId?: number
}

export const RedactorStatModal = (props: Props) => {
    const { mode, onClose, onSuccess } = props;
    const titleId = useId();

    const statId = mode === modeEnum.update ? props.statId : undefined;

    const { result: stat, loading } = useGetRequest<{ id: number }, Stat>({
        fetch: (d) => statService.get(d.id),
        params: { id: statId! },
        enabled: mode === modeEnum.update
    });

    if (mode === modeEnum.update && (loading || !stat)) {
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
                {mode === modeEnum.update
                    ? 'Редактирование стата'
                    : 'Новый стат'}
            </h2>
            <StatForm
                mode={mode}
                statId={statId}
                defaultValues={
                    mode === modeEnum.update && stat
                        ? {
                            name: stat.name,
                            description: stat.description ?? '',
                            formula: stat.formula ?? '',
                        }
                        : undefined
                }
                onSuccess={onSuccess}
                onClose={onClose}
            />
        </div>
    );
};
