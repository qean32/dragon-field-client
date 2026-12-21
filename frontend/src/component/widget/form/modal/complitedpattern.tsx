import { FormProvider } from 'react-hook-form';
import { FormSectionTitle, FormActions, SelectAttributePattern, AttributesInput } from '@/component/ui';
import { useMyForm } from '@/lib/hook';
import { ComplitedFormSchema, ComplitedSchema, type ComplitedAttributePattern } from '@/model';
import { handleRequest, toast_, cn } from '@/lib/func';
import { modeEnum } from '@/config';
import { complitedService } from '@/service';

interface Props {
    defaultValues?: ComplitedFormSchema;
    className?: string;
    mode?: modeEnum;
    complitedId?: number;
    onSuccess?: (pattern: ComplitedAttributePattern) => void;
    onClose?: () => void;
}

export const ComplitedForm = ({
    className,
    defaultValues,
    complitedId,
    mode = modeEnum.create,
    onSuccess,
    onClose,
}: Props) => {
    const isUpdate = mode === modeEnum.update;

    const { form, submitHandler } = useMyForm<ComplitedFormSchema>({
        schema: ComplitedSchema,
        submitCallBack: async (data) => {
            if (isUpdate && complitedId == null) {
                toast_('Не указан id заполненного набора');
                return;
            }

            const payload = {
                attributePatternId: data.attributePatternId,
                attributes: data.attributes ?? '',
            };

            const fetchFn = isUpdate
                ? () => complitedService.update({ id: complitedId!, ...payload })
                : () => complitedService.create(payload);

            await handleRequest({
                data,
                fetch: fetchFn,
                callback: (pattern) => {
                    toast_(isUpdate ? 'Заполненный набор обновлён' : 'Заполненный набор создан');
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
                    <SelectAttributePattern name='complitedAttributePatternIds' />
                    <AttributesInput name='attributes' />
                    <p className="text-sm text-smoke-muted">
                        Значения атрибутов в формате JSON. Ключи — имена или ID
                        атрибутов из выбранного набора.
                    </p>
                </section>

                <FormActions submitLabel={isUpdate ? 'Обновить' : 'Создать'} />
            </form>
        </FormProvider>
    );
};
