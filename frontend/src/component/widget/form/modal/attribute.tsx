import { FormProvider } from 'react-hook-form';
import { FormSectionTitle, TextInput, TextArea, FormActions } from '@/component/ui';
import { useMyForm } from '@/lib/hook';
import { AttributeFormSchema, AttributeSchema, type Attribute } from '@/model';
import { handleRequest, toast_, cn } from '@/lib/func';
import { modeEnum } from '@/config';
import { attributeService } from '@/service';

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

    const { form, submitHandler } = useMyForm<AttributeFormSchema>({
        schema: AttributeSchema,
        submitCallBack: async (data) => {
            if (isUpdate && statId == null) {
                toast_('Не указан id стата');
                return;
            }

            const payload = {
                name: data.name,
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
                    toast_(isUpdate ? 'Стат обновлён' : 'Стат создан');
                    onSuccess?.(attribute);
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
                        label="Название стата"
                        placeholder="Например, Сила"
                    />
                    <TextArea
                        name="description"
                        label="Описание"
                        placeholder="Что делает этот стат"
                        rows={3}
                    />
                </section>

                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Формула</FormSectionTitle>
                    <TextInput
                        name="formula"
                        label="Формула (необязательно)"
                        placeholder="Например: Сила * 2 + Ловкость"
                    />
                    <p className="text-sm text-smoke-muted">
                        Если формула не задана — стат заполняется вручную при
                        создании карточки. Если задана — значение вычисляется
                        автоматически из других статов набора.
                    </p>
                </section>

                <FormActions submitLabel={isUpdate ? 'Обновить' : 'Создать'} />
            </form>
        </FormProvider>
    );
};
