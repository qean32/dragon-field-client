import { useId } from 'react';
import { useGetRequest } from '@/lib/hook';
import type { AttributePattern } from '@/model';
import { modeEnum } from '@/config';
import { AttributePatternForm } from '../../form';
import { attributePatternService } from '@/service';
import { DialogShell } from '@/component/core';

type Mode = (typeof modeEnum)['create'] | (typeof modeEnum)['update'];

interface Props {
    mode: Mode;
    onClose: () => void;
    onSuccess?: (pattern: AttributePattern) => void;
    AttributePatternId?: number;
}

export const RedactorAttributePatternModal = (props: Props) => {
    const { mode, onClose, onSuccess } = props;
    const titleId = useId();

    const AttributePatternId = mode === modeEnum.update ? props.AttributePatternId : undefined;

    const { result: pattern, loading } = useGetRequest<{ id: number }, AttributePattern>({
        fetch: (d) => attributePatternService.get(d.id),
        params: { id: AttributePatternId! },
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
            title={mode === modeEnum.update ? 'Редактирование набора' : 'Новый набор атрибутов'}
            onClose={onClose}
            className="flex h-full min-h-0 flex-1 flex-col gap-4"
        >
            <AttributePatternForm
                mode={mode}
                AttributePatternId={mode === modeEnum.update ? pattern!.id : 0}
                defaultValues={
                    mode === modeEnum.update && pattern
                        ? {
                            name: pattern.name,
                            attributeIds: pattern.attributes?.map((s) => s.id) ?? [],
                        }
                        : undefined
                }
                onSuccess={onSuccess}
                onClose={onClose}
            />
        </DialogShell>
    );
};
