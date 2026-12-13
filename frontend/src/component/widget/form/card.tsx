import {
    Button,
    CropImgInput,
    FormSectionTitle,
    GalleryInput,
    SetTags,
    TextArea,
    TextInput,
} from '@/component/ui';
import { useMyForm } from '@/lib/hook';
import { cardFormSchema, cardSchema } from '@/model';
import { FormProvider } from 'react-hook-form';
import { cardService } from '@/service';
import { handleRequest, toast_ } from '@/lib/func';
import { useNavigate } from 'react-router-dom';
import type { Card } from '@/model';
import { modeEnum } from '@/pages';
import { cn, toUploadInput, isFileUploadInput } from '@/lib/func';
import { StatKitSelect } from '@/component/ui/form/select/set-stat-kit';
import { SubCategorySelect } from '@/component/ui/form/widget/subcategory-select';

interface Props {
    defaultValues?: Partial<cardFormSchema>;
    aspect?: number;
    className?: string;
    mode?: modeEnum;
    cardId: number;
}

export const CardForm = ({
    className,
    aspect = 4 / 5,
    defaultValues,
    cardId,
    mode,
}: Props) => {
    const navigate = useNavigate();
    const { form, submitHandler } = useMyForm<cardFormSchema>(
        cardSchema,
        async (data: cardFormSchema) => {
            if (mode === modeEnum.update) {
                handleRequest<cardFormSchema, Card>({
                    callback: () => {
                        toast_('Карточка обновлена');
                        navigate(`/card/${cardId}`);
                    },
                    data,
                    fetch: async (d) => {
                        const label =
                            d.label instanceof File ? await toUploadInput(d.label) : null;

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
                            id: cardId,
                            categoryId: d.categoryId,
                            subCategoryId: d.subCategoryId,
                            statKitId: d.statKitId ?? null,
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
                    },
                });
            } else {
                handleRequest<cardFormSchema, Card>({
                    callback: () => {
                        toast_('Карточка создана');
                        navigate('/catalog');
                    },
                    data,
                    fetch: (d) => cardService.create(d),
                });
            }
        },
        (data) => {
            console.log(data);
        },
        defaultValues,
    );

    return (
        <FormProvider {...form}>
            <form
                onSubmit={submitHandler}
                className={cn('flex flex-col gap-8', className)}
                noValidate
            >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    {/* Левая колонка — основное */}
                    <div className="flex flex-col gap-6 lg:col-span-8">
                        <section className="flex flex-col gap-4">
                            <FormSectionTitle>Основное</FormSectionTitle>

                            <div className="flex items-start gap-5">
                                <CropImgInput
                                    aspect={aspect}
                                    name="label"
                                    labelClass="w-50 sm:w-58 bg-dark"
                                />

                                <div className="flex min-w-0 flex-1 flex-col gap-4">
                                    <div className="flex flex-col">
                                        <TextInput
                                            name="name"
                                            title="Наименование"
                                            placeholder="..."
                                        />
                                        <TextInput
                                            name="subtitle"
                                            title="Подзаголовок"
                                            placeholder="..."
                                        />
                                    </div>
                                    <SetTags name="tagIds" />
                                    <SubCategorySelect />
                                </div>
                            </div>
                        </section>

                        <section className="flex flex-col gap-4">
                            <FormSectionTitle>Атрибуты</FormSectionTitle>
                            <TextArea
                                name="attributes"
                                title=""
                            />
                        </section>
                    </div>

                    {/* Правая колонка — связи */}
                    <div className="flex flex-col gap-6 lg:col-span-4">
                        <section className="flex flex-col gap-4">
                            <FormSectionTitle>Набор статов</FormSectionTitle>
                            <StatKitSelect name="statKitId" />
                        </section>
                    </div>
                </div>

                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Галерея</FormSectionTitle>
                    <GalleryInput name="gallery" title="" max={10} />
                </section>

                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Описание</FormSectionTitle>
                    <TextArea name="description" title="" />
                </section>

                <Button type="submit" variant="secondary">
                    {mode === modeEnum.update ? 'Обновить карточку' : 'Создать карточку'}
                </Button>
            </form>
        </FormProvider>
    );
};
