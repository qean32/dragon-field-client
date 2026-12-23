import { useId } from 'react';
import { useGetRequest } from '@/lib/hook';
import type { Attribute } from '@/model';
import { modeEnum } from '@/config';
import { AttributeForm } from '../../form';
import { attributeService } from '@/service';

type Mode = (typeof modeEnum)['create'] | (typeof modeEnum)['update'];

interface Props {
    mode: Mode;
    onClose: () => void;
    onSuccess?: (attribute: Attribute) => void;
    statId?: number
}

export const RedactorAttributeModal = (props: Props) => {
    const { mode, onClose, onSuccess } = props;
    const titleId = useId();

    const statId = mode === modeEnum.update ? props.statId : undefined;

    const { result: attribute, loading } = useGetRequest<{ id: number }, Attribute>({
        fetch: (d) => attributeService.get(d.id),
        params: { id: statId! },
        enabled: mode === modeEnum.update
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
            <AttributeForm
                mode={mode}
                statId={statId}
                defaultValues={
                    mode === modeEnum.update && attribute
                        ? {
                            name: attribute.name,
                            description: attribute.description ?? '',
                            formula: attribute.formula ?? '',
                        }
                        : undefined
                }
                onSuccess={onSuccess}
                onClose={onClose}
            />
        </div>
    );
};
