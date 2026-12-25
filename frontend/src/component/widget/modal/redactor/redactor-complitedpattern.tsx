import { useId } from 'react';
import { useGetRequest } from '@/lib/hook';
import type { ComplitedAttributePattern } from '@/model';
import { modeEnum } from '@/config';
import { ComplitedForm } from '../../form';
import { complitedService } from '@/service';
import { DialogShell } from '@/component/core';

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
        <DialogShell
            titleId={titleId}
            title={mode === modeEnum.update ? 'Редактирование заполненного набора' : 'Новый заполненный набор'}
            onClose={onClose}
            className="flex h-full min-h-0 flex-1 flex-col gap-4"
        >
            <ComplitedForm
                mode={mode}
                complitedId={complitedId}
                defaultValues={
                    mode === modeEnum.update && pattern
                        ? {
                            AttributePatternId: pattern.AttributePatternId ?? null,
                            attributes: pattern.attributes ?? '',
                        }
                        : undefined
                }
                onSuccess={onSuccess}
                onClose={onClose}
            />
        </DialogShell>
    );
};
