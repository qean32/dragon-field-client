import { FormProvider } from 'react-hook-form';
import { TextInput, TextArea, FormActions } from '@/component/ui';
import { useMyForm } from '@/lib/hook';
import { AttributeFormSchema, AttributeSchema, type Attribute } from '@/model';
import { handleRequest, toast_, cn } from '@/lib/func';
import { modeEnum } from '@/config';
import { attributeService } from '@/service';
import { useAttributes } from '@/store';

interface Props {
    defaultValues?: AttributeFormSchema;
    className?: string;
    mode?: modeEnum;
    statId?: number;
    onSuccess?: (attribute: Attribute) => void;
    onClose?: () => void;
}

export const AttributeForm = ({
    className,
    defaultValues,
    statId,
    mode = modeEnum.create,
    onSuccess,
    onClose,
}: Props) => {
    const isUpdate = mode === modeEnum.update;
    const { refetch } = useAttributes()

    const { form, submitHandler } = useMyForm<AttributeFormSchema>({
        schema: AttributeSchema,
        submitCallBack: async (data) => {
            if (isUpdate && statId == null) {
                toast_('Не указан id атрибута');
                return;
            }

            const payload = {
                name: data.name,
                formulaName: data.formulaName,
                description: data.description ?? '',
                formula: data.formula ?? '',
            };

            const fetchFn = isUpdate
                ? () => attributeService.update({ id: statId!, ...payload })
                : () => attributeService.create(payload);

            await handleRequest({
                data,
                fetch: fetchFn,
                callback: (attribute) => {
                    toast_(isUpdate ? 'Атрибут обновлён' : 'Атрибут создан');
                    onSuccess?.(attribute);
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
                <TextInput
                    noError
                    name="name"
                    label="Название атрибута"
                    placeholder="Например, Сила"
                />
                <TextInput
                    noError
                    name="formulaName"
                    label="Имя формулы"
                    placeholder="Например, strength"
                />
                <TextArea
                    onError
                    name="description"
                    label="Описание"
                    placeholder="Что делает этот атрибут"
                    rows={3}
                />
                <TextInput
                    name="formula"
                    noError
                    label="Формула (необязательно)"
                    placeholder="Например: Сила * 2 + Ловкость"
                />
                <p className="text-sm text-text-muted/70 leading-relaxed">
                    Если формула не задана — атрибут заполняется вручную при
                    создании карточки. Если задана — значение вычисляется
                    автоматически из других атрибутов набора.
                </p>

                <FormActions submitLabel={isUpdate ? 'Обновить' : 'Создать'} onCancel={onClose} />
            </form>
        </FormProvider>
    );
};
