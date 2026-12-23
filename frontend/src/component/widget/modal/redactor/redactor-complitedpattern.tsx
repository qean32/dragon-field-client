import { useId } from 'react';
import { useGetRequest } from '@/lib/hook';
import type { ComplitedAttributePattern } from '@/model';
import { modeEnum } from '@/config';
import { ComplitedForm } from '../../form';
import { complitedService } from '@/service';

type Mode = (typeof modeEnum)['create'] | (typeof modeEnum)['update'];

interface Props {
    mode: Mode;
    onClose: () => void;
    onSuccess?: (pattern: ComplitedAttributePattern) => void;
    complitedId?: number;
}

export const RedactorComplitedModal = (props: Props) => {
    const { mode, onClose, onSuccess } = props;
    const titleId = useId();

    const complitedId = mode === modeEnum.update ? props.complitedId : undefined;

    const { result: pattern, loading } = useGetRequest<{ id: number }, ComplitedAttributePattern>({
        fetch: (d) => complitedService.get(d.id),
        params: { id: complitedId! },
        enabled: mode === modeEnum.update,
    });

    if (mode === modeEnum.update && (loading || !pattern)) {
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
                    ? 'Редактирование заполненного набора'
                    : 'Новый заполненный набор'}
            </h2>
            <ComplitedForm
                mode={mode}
                complitedId={complitedId}
                defaultValues={
                    mode === modeEnum.update && pattern
                        ? {
                            attributePatternId: pattern.attributePatternId,
                            attributes: pattern.attributes ?? '',
                        }
                        : undefined
                }
                onSuccess={onSuccess}
                onClose={onClose}
            />
        </div>
    );
};
