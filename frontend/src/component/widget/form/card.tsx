import { FormProvider } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import {
    AttributesInput,
    Button,
    CropImgInput,
    FormSectionTitle,
    GalleryInput,
    SelectTags,
    TextArea,
    TextInput,
} from '@/component/ui';
import { useMyForm } from '@/lib/hook';
import { cardService } from '@/service';
import { handleRequest, toast_, cn, toUploadInput, isFileUploadInput } from '@/lib/func';
import { modeEnum } from '@/config';
import { AttributePattern, CardFormSchema, CardSchema, ComplitedAttributePattern, Card as CardModel } from '@/model';
import { SelectRelatedCards, SelectSubCategory } from '@/component/ui/form/widget';
import { SelectComplitedPatterns } from '@/component/ui/form/widget/select-complited';

interface Props {
    defaultValues?: CardFormSchema;
    aspect?: number;
    className?: string;
    mode?: modeEnum;
    cardId?: number;
    AttributePattern?: AttributePattern | null;
    complitedPatterns?: ComplitedAttributePattern[];
    initialRelated?: CardModel[];
}

export const CardForm = ({
    className,
    aspect = 4 / 5,
    defaultValues,
    cardId,
    mode = modeEnum.create,
    AttributePattern,
    complitedPatterns = [],
    initialRelated = [],
}: Props) => {
    const navigate = useNavigate();
    const isUpdate = mode === modeEnum.update;

    const { form, submitHandler } = useMyForm<CardFormSchema>({
        schema: CardSchema,
        submitCallBack: async (data) => {
            if (isUpdate && cardId == null) {
                toast_('Не указан id карточки');
                return;
            }

            const fetchFn = isUpdate
                ? async (d: typeof data) => {
                    const labelRaw = d.label ? await toUploadInput(d.label) : null;
                    const label = typeof labelRaw === 'string' ? null : labelRaw;

                    const newFiles: File[] = [];
                    const existingUrls: string[] = [];

                    (d.gallery ?? []).forEach((v) => {
                        if (v instanceof File) {
                            newFiles.push(v);
                        } else if (typeof v === 'string') {
                            existingUrls.push(v);
                        } else if (isFileUploadInput(v)) {
                            if (v.content == null) {
                                existingUrls.push(v.filename);
                            } else {
                                newFiles.push(new File([v.content], v.filename, { type: v.mimeType }));
                            }
                        }
                    });

                    const uploadedFiles = newFiles.length
                        ? await Promise.all(newFiles.map(toUploadInput))
                        : [];

                    const gallery = uploadedFiles.filter(
                        (v): v is Exclude<typeof v, string> => typeof v !== 'string',
                    );

                    return cardService.update({
                        id: cardId!,
                        categoryId: d.categoryId,
                        subCategoryId: d.subCategoryId,
                        name: d.name,
                        subtitle: d.subtitle,
                        description: d.description,
                        label,
                        gallery,
                        galleryUrls: existingUrls,
                        tagIds: d.tagIds ?? [],
                        relatedIds: d.relatedIds ?? [],
                        attributes: d.attributes ?? '',
                        complitedAttributePatternIds: d.complitedAttributePatternIds ?? [],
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
        defaultValues,
    });
    const { isSubmitting } = form.formState;

    return (
        <FormProvider {...form}>
            <form
                onSubmit={submitHandler}
                className={cn('flex flex-col gap-8', className)}
                noValidate
            >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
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
                                <SelectTags name="tagIds" />
                                <SelectSubCategory />
                            </div>
                        </div>
                    </section>

                    <section className="flex flex-col">
                        <div className="flex flex-col gap-4">
                            <GalleryInput name="gallery" max={10} />
                        </div>

                        <div className="flex flex-col gap-4">
                            <TextArea name="description" label="Описание" />
                        </div>
                    </section>
                </div>

                <section className="flex flex-col gap-4">
                    <AttributesInput
                        name="attributes"
                        attributePattern={AttributePattern}
                        complitedPatterns={complitedPatterns}
                    />
                </section>

                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Наборы атрибутов</FormSectionTitle>
                    <SelectComplitedPatterns name="complitedAttributePatternIds" />
                    <p className="text-sm text-smoke-muted">
                        Выберите заполненные наборы атрибутов, которые будут
                        привязаны к карточке.
                    </p>
                </section>

                <section className="flex flex-col gap-4">
                    <SelectRelatedCards
                        name="relatedIds"
                        excludeId={cardId}
                        initialCards={initialRelated}
                    />
                </section>

                <div className="flex justify-end">
                    <Button type="submit" variant="secondary" loading={isSubmitting}>
                        {isUpdate ? 'Обновить карточку' : 'Создать карточку'}
                    </Button>
                </div>
            </form>
        </FormProvider>
    );
};
