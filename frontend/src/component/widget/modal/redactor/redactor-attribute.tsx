import { useId } from 'react';
import { useGetRequest } from '@/lib/hook';
import type { Attribute } from '@/model';
import { modeEnum } from '@/config';
import { AttributeForm } from '../../form';
import { attributeService } from '@/service';
import { DialogShell } from '@/component/core';

type Mode = (typeof modeEnum)['create'] | (typeof modeEnum)['update'];

interface Props {
    mode: Mode;
    onClose: () => void;
    onSuccess?: (attribute: Attribute) => void;
    statId?: number;
}

export const RedactorAttributeModal = (props: Props) => {
    const { mode, onClose, onSuccess } = props;
    const titleId = useId();

    const statId = mode === modeEnum.update ? props.statId : undefined;

    const { result: attribute, loading } = useGetRequest<{ id: number }, Attribute>({
        fetch: (d) => attributeService.get(d.id),
        params: { id: statId! },
        enabled: mode === modeEnum.update,
    });

    if (mode === modeEnum.update && (loading || !attribute)) {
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
            title={mode === modeEnum.update ? 'Редактирование атрибута' : 'Новый атрибут'}
            onClose={onClose}
            className="flex h-full min-h-0 flex-1 flex-col gap-4"
        >
            <AttributeForm
                mode={mode}
                statId={statId}
                defaultValues={
                    mode === modeEnum.update && attribute
                        ? {
                            name: attribute.name,
                            formulaName: attribute.formulaname,
                            description: attribute.description ?? '',
                            formula: attribute.formula ?? '',
                        }
                        : undefined
                }
                onSuccess={onSuccess}
                onClose={onClose}
            />
        </DialogShell>
    );
};
