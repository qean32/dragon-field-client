import { FormSectionTitle, Button, TextInput } from '@/component/ui';
import { cn } from '@/lib/func';
import { useMyForm } from '@/lib/hook';
import { tagsFormSchema, tagsSchema } from '@/model';
import { FormProvider } from 'react-hook-form';
import { tagService } from '@/service';
import { handleRequest, toast_ } from '@/lib/func';
import { useNavigate } from 'react-router-dom';
import type { Tag } from '@/model';

interface Props {
    className?: string;
}

export const TagForm = ({ className }: Props) => {
    const navigate = useNavigate();
    const { form, submitHandler } =
        useMyForm<tagsFormSchema>(
            tagsSchema,
            async (data: tagsFormSchema) => {
                handleRequest<tagsFormSchema, Tag>({
                    callback: () => {
                        toast_("Тэг создан");
                        navigate("/");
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

                <Button type="submit" variant="secondary">Создать тэг</Button>
            </form>
        </FormProvider>
    );
};

