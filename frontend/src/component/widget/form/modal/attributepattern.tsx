import { FormProvider } from 'react-hook-form';
import { FormActions, FormSectionTitle, SelectAttributes, TextInput } from '@/component/ui';
import { useMyForm } from '@/lib/hook';
import { AttributePatternFormSchema, AttributePatternSchema, type AttributePattern } from '@/model';
import { attributePatternService } from '@/service';
import { handleRequest, toast_, cn } from '@/lib/func';
import { modeEnum } from '@/config';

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
                    toast_(isUpdate ? 'Набор статов обновлён' : 'Набор статов создан');
                    onSuccess?.(pattern);
                    onClose?.();
                },
            });
        },
        defaultValues,
    });

    return (
        <FormProvider {...form}>
            <form
                onSubmit={submitHandler}
                className={cn('flex flex-col gap-8', className)}
                noValidate
            >
                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Основное</FormSectionTitle>
                    <TextInput
                        name="name"
                        label="Название набора"
                        placeholder="Например, Базовые статы"
                    />
                </section>

                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Статы</FormSectionTitle>
                    <SelectAttributes name="attributeIds" title="Статы" />
                    <p className="text-sm text-smoke-muted">
                        Статы добавляются как теги. Порядок выбора сохраняется.
                    </p>
                </section>

                <FormActions submitLabel={isUpdate ? 'Обновить набор' : 'Создать набор'} />
            </form>
        </FormProvider>
    );
};
