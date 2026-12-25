import { FormProvider } from 'react-hook-form';
import { FormActions, SelectAttributePattern, AttributesInput } from '@/component/ui';
import { useMyForm } from '@/lib/hook';
import { ComplitedFormSchema, ComplitedSchema, type ComplitedAttributePattern } from '@/model';
import { handleRequest, toast_, cn } from '@/lib/func';
import { modeEnum } from '@/config';
import { complitedService } from '@/service';
import { useAttributes } from '@/store';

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
    const { refetch } = useAttributes()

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
                <SelectAttributePattern />
                <AttributesInput name='attributes' />
                <p className="text-sm text-text-muted/70 leading-relaxed">
                    Значения атрибутов в формате JSON. Ключи — имена или ID
                    атрибутов из выбранного набора.
                </p>
                <FormActions submitLabel={isUpdate ? 'Обновить' : 'Создать'} onCancel={onClose} />
            </form>
        </FormProvider>
    );
};
