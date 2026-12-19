import { useId } from 'react';
import { StatKitForm } from '@/component/widget/form/modal/stat-kit';
import { useGetRequest } from '@/lib/hook';
import { statKitService } from '@/service';
import type { StatKit } from '@/model';
import { modeEnum } from '@/config';

type Mode = (typeof modeEnum)['create'] | (typeof modeEnum)['update'];

interface Props {
    mode: Mode;
    onClose: () => void;
    onSuccess?: (kit: StatKit) => void;
    statKitId?: number;
}

export const RedactorStatKitModal = (props: Props) => {
    const { mode, onClose, onSuccess } = props;
    const titleId = useId();

    const statKitId = mode === modeEnum.update ? props.statKitId : undefined;

    const { result: kit, loading } = useGetRequest<{ id: number }, StatKit>({
        fetch: (d) => statKitService.get(d.id),
        params: { id: statKitId! },
        enabled: mode === modeEnum.update,
    });

    if (mode === modeEnum.update && (loading || !kit)) {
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
                    ? 'Редактирование набора'
                    : 'Новый набор статов'}
            </h2>
            <StatKitForm
                mode={mode}
                statKitId={mode === modeEnum.update ? kit!.id : 0}
                defaultValues={
                    mode === modeEnum.update && kit
                        ? {
                            name: kit.name,
                            statIds: kit.stats?.map((s) => s.id) ?? [],
                        }
                        : undefined
                }
                onSuccess={onSuccess}
                onClose={onClose}
            />
        </div>
    );
};
