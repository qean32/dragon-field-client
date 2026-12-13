import { Layout } from '@/component/core';
import { CardForm, NoFoundNotification } from '@/component/widget';
import { createCardKit } from '@/config';
import { useGetRequest } from '@/lib/hook';
import { Card, cardFormSchema, FileValue } from '@/model';
import { cardService } from '@/service';
import { isFileUploadInput, isDataUrl, isUrlLike } from '@/lib/func';
import { useParams, useSearchParams } from 'react-router-dom';
import { useCategories, useStats } from '@/store';

export enum modeEnum {
    update = "update",
    create = "create",
}

const toDefaultUpload = (s: unknown): FileValue | null => {
    if (!s) return null;
    if (isFileUploadInput(s)) return s;
    if (typeof s !== 'string') return null;

    if (isDataUrl(s)) {
        const [meta, content] = s.split(',', 2);
        const mimeType = meta.slice(5, meta.indexOf(';'));
        return { filename: 'image', mimeType, content };
    }

    if (isUrlLike(s)) {
        return { filename: s, mimeType: 'image/*', content: null };
    }

    return { filename: 'image', mimeType: 'image/png', content: s };
};

interface ShellProps {
    mode: modeEnum;
    category: string;
    children: React.ReactNode;
}

const RedactorShell = ({ mode, category, children }: ShellProps) => (
    <Layout
        maxWidth="max-w-[800px]"
        breadcrumbs={[
            { label: 'Главная', href: '/' },
            { label: 'Персонажи', href: '/characters' },
            { label: mode === modeEnum.update ? 'Редактирование' : 'Создание' },
        ]}
    >
        <div className="relative">
            <header className="mb-8 flex flex-col gap-2">
                <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl min-[900px]:text-5xl">
                    {mode === modeEnum.update ? "Редактирование карточки" : "Создание карточки"}
                </h1>
                <div className="mt-1 h-1 w-16 rounded-full bg-linear-to-r from-dragon-magic to-transparent" />
            </header>

            <div className="rounded-2xl bg-dark-primary/60 p-5 shadow-2xl backdrop-blur-sm sm:p-7 2xl:p-9">
                {children}
            </div>
        </div>
    </Layout>
);

const UpdateCard = ({ id, category }: { id: number; category: string }) => {
    const { data: card } = useGetRequest<{ id: number }, Card, { id: number }>({
        buildData: (p) => ({ id: p.id }),
        fetch: (d) => cardService.get(d.id),
        params: { id },
        enabled: !!id,
    });

    if (!card) {
        return <NoFoundNotification message='Ничего не нашел!' />;
    }

    const defaultValues: Partial<cardFormSchema> = {
        categoryId: card.categoryId,
        subCategoryId: card.subCategoryId,
        name: card.name,
        subtitle: card.subtitle,
        description: card.description,
        label: toDefaultUpload((card as unknown as { label?: unknown }).label),
        gallery:
            ((card as unknown as { gallery?: unknown[] }).gallery ?? [])
                .map(toDefaultUpload)
                .filter((v): v is FileValue => v != null),
        tagIds: card.tags?.map((t) => t.id) ?? [],
        relatedIds: card.related?.map((c) => c.id) ?? [],
        attributes: card.attributes ?? null,
    };
    const { statKits } = useStats()

    return (
        <RedactorShell mode={modeEnum.update} category={category}>
            <CardForm
                // @ts-ignore
                statKit={statKits?.find(item => item.id == card.category?.statKitId)}
                {...{ ...createCardKit[category] }}
                defaultValues={defaultValues}
                mode={modeEnum.update}
                cardId={card.id}
            />
        </RedactorShell>
    );
};

const CreateCard = ({ category }: { category: string }) => {
    const { categories } = useCategories()
    console.log(categories, category, categories?.find(item => item.id == Number(category))?.statKit)
    return (
        <RedactorShell mode={modeEnum.create} category={category}>
            <CardForm
                statKit={categories?.find(item => item.id == category)?.statKit ?? []}
                {...{ ...createCardKit[category] }}
                mode={modeEnum.create}
                cardId={0}
            />
        </RedactorShell>
    );
};

export const RedactorCard = () => {
    const [params] = useSearchParams();
    const idParam = params.get('id');
    const id = idParam ? Number(idParam) : null;
    const { category } = useParams();

    if (!category) {
        return <NoFoundNotification message='Ничего не нашел!' />;
    }

    if (id != null && Number.isFinite(id)) {
        return <UpdateCard id={id} category={category} />;
    }

    return <CreateCard category={category} />;
};
