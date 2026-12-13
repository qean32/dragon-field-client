import { FormSectionTitle, Button, TextInput } from '@/component/ui';
import { cn } from '@/lib/func';
import { useMyForm } from '@/lib/hook';
import { tagsFormSchema, tagsSchema } from '@/model';
import { FormProvider } from 'react-hook-form';
import { tagService } from '@/service';
import { handleRequest, toast_ } from '@/lib/func';
import type { Tag } from '@/model';

interface Props {
    className?: string;
    onClose: () => void;
    onSuccess?: (created: Tag) => void;
}

export const TagForm = ({ className, onClose, onSuccess }: Props) => {
    const { form, submitHandler } =
        useMyForm<tagsFormSchema>(
            tagsSchema,
            async (data: tagsFormSchema) => {
                handleRequest<tagsFormSchema, Tag>({
                    callback: (created) => {
                        toast_("Тэг создан");
                        onSuccess?.(created);
                    },
                    data,
                    fetch: (d) => tagService.create(d.name),
                });
            },
            (errors) => {
                const first = Object.values(errors as Record<string, { message?: string }>)[0]?.message;
                toast_(first ?? "Ошибка при создании тэга");
            },
        )

    return (
        <FormProvider {...form}>
            <form onSubmit={submitHandler} className={cn('flex flex-col gap-8', className)} noValidate>
                <section className="flex flex-col gap-4">
                    <FormSectionTitle> </FormSectionTitle>
                    <TextInput name='name' placeholder='...' />
                </section>

                <div className="flex flex-wrap justify-end gap-2">
                    <Button variant="ghost" type="button" onClick={onClose}>
                        Отмена
                    </Button>
                    <Button type="submit" variant="secondary">Создать тэг</Button>
                </div>
            </form>
        </FormProvider>
    );
};

