import { useId } from 'react';
import { useGetRequest } from '@/lib/hook';
import type { AttributePattern } from '@/model';
import { modeEnum } from '@/config';
import { AttributePatternForm } from '../../form';
import { attributePatternService } from '@/service';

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
        </div>
    );
};
