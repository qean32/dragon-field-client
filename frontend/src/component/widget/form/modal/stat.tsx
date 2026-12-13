import { Button, FormSectionTitle, TextArea, TextInput } from '@/component/ui';
import { useMyForm } from '@/lib/hook';
import { statSchema, type statFormSchema, type Stat } from '@/model';
import { FormProvider } from 'react-hook-form';
import { statService } from '@/service';
import { handleRequest, toast_, cn } from '@/lib/func';

interface Props {
    className?: string;
    onClose: () => void;
    onSuccess?: (created: Stat) => void;
}

export const StatForm = ({ className, onClose, onSuccess }: Props) => {

    const { form, submitHandler } = useMyForm<statFormSchema>(
        statSchema,
        async (data: statFormSchema) => {
            handleRequest<statFormSchema, Stat>({
                data,
                callback: (created) => {
                    toast_('Стат создан');
                    onSuccess?.(created);
                },
                fetch: (d) =>
                    statService.create({
                        name: d.name,
                        description: d.description ?? '',
                        formula: d.formula,
                    }),
            });
        },
        (data) => console.log(data),
    );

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
                        title="Название стата"
                        placeholder="Например, Сила"
                    />
                </section>

                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Описание</FormSectionTitle>
                    <TextArea
                        name="description"
                        title="Что делает стат (необязательно)"
                    />
                </section>

                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Формула</FormSectionTitle>
                    <TextArea
                        name="formula"
                        title="Например: base + level * 2"
                    />
                    <p className="text-sm text-white/50">
                        Формула расчёта значения стата. Максимум — 2000 символов.
                    </p>
                </section>

                <div className="flex flex-wrap justify-end gap-2">
                    <Button variant="ghost" type="button" onClick={onClose}>
                        Отмена
                    </Button>
                    <Button type="submit" variant="secondary">
                        Создать стат
                    </Button>
                </div>
            </form>
        </FormProvider>
    );
};
