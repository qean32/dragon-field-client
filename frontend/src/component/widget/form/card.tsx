import * as React from 'react';
import { FormProvider } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import {
    AttributesInput,
    Button,
    CropImgInput,
    FormSectionTitle,
    GalleryInput,
    SetTags,
    TextArea,
    TextInput,
} from '@/component/ui';
import { SubCategorySelect } from '@/component/ui/form/widget/subcategory-select';
import { useMyForm } from '@/lib/hook';
import { cardSchema } from '@/model';
import { cardService } from '@/service';
import { handleRequest, toast_, cn, toUploadInput, isFileUploadInput } from '@/lib/func';
import type { Card, StatKit } from '@/model';
import { modeEnum } from '@/pages';

interface Props {
    defaultValues?: Partial<ReturnType<typeof cardSchema.parse>>;
    aspect?: number;
    className?: string;
    mode?: modeEnum;
    cardId?: number;
    statKit?: StatKit | null;
}

export const CardForm = ({
    className,
    aspect = 4 / 5,
    defaultValues,
    cardId,
    mode = modeEnum.create,
    statKit,
}: Props) => {
    const navigate = useNavigate();
    const isUpdate = mode === modeEnum.update;

    const { form, submitHandler } = useMyForm(
        cardSchema,
        async (data) => {
            if (isUpdate && cardId == null) {
                toast_('Не указан id карточки');
                return;
            }

            const fetchFn = isUpdate
                ? async (d: typeof data) => {
                    const label =
                        d.label instanceof File
                            ? await toUploadInput(d.label)
                            : typeof d.label === 'string'
                                ? d.label
                                : null;

                    const newFiles: File[] = [];
                    const existingUrls: string[] = [];

                    (d.gallery ?? []).forEach((v) => {
                        if (v instanceof File) newFiles.push(v);
                        else if (isFileUploadInput(v)) existingUrls.push(v.filename);
                        else if (typeof v === 'string') existingUrls.push(v);
                    });

                    const uploadedFiles = newFiles.length
                        ? await Promise.all(newFiles.map(toUploadInput))
                        : [];

                    return cardService.update({
                        id: cardId!,
                        categoryId: d.categoryId,
                        subCategoryId: d.subCategoryId,
                        name: d.name,
                        subtitle: d.subtitle,
                        description: d.description,
                        label,
                        gallery: uploadedFiles,
                        galleryUrls: existingUrls,
                        tagIds: d.tagIds ?? [],
                        relatedIds: d.relatedIds ?? [],
                        attributes: d.attributes ?? '',
                    });
                }
                : (d: typeof data) => cardService.create(d);

            await handleRequest({
                data,
                fetch: fetchFn,
                callback: () => {
                    toast_(isUpdate ? 'Карточка обновлена' : 'Карточка создана');
                    navigate(isUpdate ? `/card/${cardId}` : '/catalog');
                },
            });
        },
        {
            defaultValues,
            toastOnError: false,
            onInvalid: (errors) => {
                const first = Object.values(errors)[0]?.message;
                toast_(typeof first === 'string' ? first : 'Проверьте поля формы');
            },
        },
    );

    const { isSubmitting } = form.formState;

    return (
        <FormProvider {...form}>
            <form
                onSubmit={submitHandler}
                className={cn('flex flex-col gap-8', className)}
                noValidate
            >
                <div className="flex flex-col gap-6">
                    <section className="flex flex-col gap-4">
                        <FormSectionTitle>Основное</FormSectionTitle>

                        <div className="flex items-start gap-5">
                            <CropImgInput
                                aspect={aspect}
                                name="label"
                                labelClass="w-48 sm:w-56 bg-dark"
                            />

                            <div className="flex min-w-0 flex-1 flex-col gap-4">
                                <div className="flex flex-col gap-2">
                                    <TextInput
                                        name="name"
                                        label="Наименование"
                                        placeholder="Например: Дракон"
                                    />
                                    <TextInput
                                        name="subtitle"
                                        label="Подзаголовок"
                                        placeholder="Например: Огнедышащий"
                                    />
                                </div>
                                <SetTags name="tagIds" />
                                <SubCategorySelect />
                            </div>
                        </div>
                    </section>

                    <section className="flex flex-col gap-4">
                        <FormSectionTitle>Атрибуты</FormSectionTitle>
                        <AttributesInput name="attributes" statKit={statKit} />
                    </section>
                </div>

                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Галерея</FormSectionTitle>
                    <GalleryInput name="gallery" max={10} />
                </section>

                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Описание</FormSectionTitle>
                    <TextArea name="description" label="Описание" />
                </section>

                <Button type="submit" variant="secondary" loading={isSubmitting}>
                    {isUpdate ? 'Обновить карточку' : 'Создать карточку'}
                </Button>
            </form>
        </FormProvider>
    );
};
