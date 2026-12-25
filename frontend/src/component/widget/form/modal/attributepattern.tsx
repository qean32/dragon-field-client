import { FormProvider } from 'react-hook-form';
import { FormActions, SelectAttributes, TextInput } from '@/component/ui';
import { useMyForm } from '@/lib/hook';
import { AttributePatternFormSchema, AttributePatternSchema, type AttributePattern } from '@/model';
import { attributePatternService } from '@/service';
import { handleRequest, toast_, cn } from '@/lib/func';
import { modeEnum } from '@/config';
import { useAttributes } from '@/store';

interface Props {
    defaultValues?: AttributePatternFormSchema;
    className?: string;
    mode?: modeEnum;
    AttributePatternId?: number;
    onSuccess?: (pattern: AttributePattern) => void;
    onClose?: () => void;
}

export const AttributePatternForm = ({
    className,
    defaultValues,
    AttributePatternId,
    mode = modeEnum.create,
    onSuccess,
    onClose,
}: Props) => {
    const isUpdate = mode === modeEnum.update;
    const { refetch } = useAttributes()

    const { form, submitHandler } = useMyForm<AttributePatternFormSchema>({
        schema: AttributePatternSchema,
        submitCallBack: async (data) => {
            if (isUpdate && AttributePatternId == null) {
                toast_('Не указан id набора');
                return;
            }

            const fetchFn = isUpdate
                ? (d: typeof data) =>
                    attributePatternService.update({
                        id: AttributePatternId!,
                        name: d.name,
                        attributeIds: d.attributeIds ?? [],
                    })
                : (d: typeof data) =>
                    attributePatternService.create({
                        name: d.name,
                        attributeIds: d.attributeIds ?? [],
                    });

            await handleRequest({
                data,
                fetch: fetchFn,
                callback: (pattern) => {
                    toast_(isUpdate ? 'Набор атрибутов обновлён' : 'Набор атрибутов создан');
                    onSuccess?.(pattern);
                    onClose?.();
                    refetch()
                },
            });
        },
        defaultValues,
    });

    return (
        <FormProvider {...form}>
            <form
                onSubmit={submitHandler}
                className={cn('flex flex-col gap-6 flex-1', className)}
                noValidate
            >
                <section className="flex flex-col gap-4">
                    <TextInput
                        name="name"
                        noError
                        label="Название набора"
                        placeholder="Например, Базовые атрибуты"
                    />
                </section>

                <section className="flex flex-col gap-4">
                    <SelectAttributes name="attributeIds" title="Атрибуты" />
                    <p className="text-sm text-text-muted/70 leading-relaxed">
                        Атрибуты добавляются как теги. Порядок выбора сохраняется.
                    </p>
                </section>

                <FormActions submitLabel={isUpdate ? 'Обновить набор' : 'Создать набор'} onCancel={onClose} />
            </form>
        </FormProvider>
    );
};
