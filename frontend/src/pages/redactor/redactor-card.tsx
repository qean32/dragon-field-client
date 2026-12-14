import * as React from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Layout } from '@/component/core';
import { CardForm, NoFoundNotification } from '@/component/widget';
import { createCardKit } from '@/config';
import { useGetRequest } from '@/lib/hook';
import { cardService } from '@/service';
import { isFileUploadInput, isDataUrl, isUrlLike } from '@/lib/func';
import { useCategories, useStats } from '@/store';
import { modeEnum } from '@/pages'; // ← импорт, не дублирование
import type { Card, cardFormSchema, FileValue } from '@/model';

const toDefaultUpload = (s: unknown): FileValue | null => {
    if (!s) return null;
    if (isFileUploadInput(s)) return s;
    if (typeof s !== 'string') return null;

    if (isDataUrl(s)) {
        const [meta, content] = s.split(',', 2);
        const semi = meta.indexOf(';');
        const mimeType = semi === -1 ? meta.slice(5) : meta.slice(5, semi);
        return { filename: 'image', mimeType, content };
    }

    if (isUrlLike(s)) {
        const filename = s.split('/').pop() || s;
        return { filename, mimeType: 'image/*', content: null };
    }

    return { filename: 'image', mimeType: 'image/png', content: s };
};

interface ShellProps {
    mode: modeEnum;
    children: React.ReactNode;
    breadcrumbLabel: string;
}

const RedactorShell = ({ mode, children, breadcrumbLabel }: ShellProps) => (
    <Layout
        maxWidth="max-w-[800px]"
        breadcrumbs={[
            { label: 'Главная', href: '/' },
            { label: breadcrumbLabel, href: `/${breadcrumbLabel}` },
            { label: mode === modeEnum.update ? 'Редактирование' : 'Создание' },
        ]}
    >
        <div className="relative">
            <header className="mb-8 flex flex-col gap-2">
                <h1 className="text-3xl font-extrabold tracking-tight text-platinum sm:text-4xl min-[900px]:text-5xl">
                    {mode === modeEnum.update
                        ? 'Редактирование карточки'
                        : 'Создание карточки'}
                </h1>
                <div className="mt-1 h-1 w-16 rounded-full bg-gradient-to-r from-dragon-magic to-transparent" />
            </header>

            <div className="rounded-2xl bg-dark-primary/60 p-5 shadow-2xl backdrop-blur-sm sm:p-7 2xl:p-9">
                {children}
            </div>
        </div>
    </Layout>
);

const UpdateCard = ({ id, category }: { id: number; category: string }) => {
    const { data: card, loading } = useGetRequest<{ id: number }, Card, { id: number }>({
        buildData: (p) => ({ id: p.id }),
        fetch: (d) => cardService.get(d.id),
        params: { id },
        depsKey: id,
        enabled: !!id,
    });

    const { statKits } = useStats();

    const defaultValues = React.useMemo<Partial<cardFormSchema> | undefined>(() => {
        if (!card) return undefined;
        return {
            categoryId: card.categoryId,
            subCategoryId: card.subCategoryId,
            name: card.name,
            subtitle: card.subtitle,
            description: card.description,
            label: toDefaultUpload((card as unknown as { label?: unknown }).label),
            gallery: ((card as unknown as { gallery?: unknown[] }).gallery ?? [])
                .map(toDefaultUpload)
                .filter((v): v is FileValue => v != null),
            tagIds: card.tags?.map((t) => t.id) ?? [],
            relatedIds: card.related?.map((c) => c.id) ?? [],
            attributes: card.attributes ?? null,
        };
    }, [card]);

    if (loading) {
        return (
            <RedactorShell mode={modeEnum.update} breadcrumbLabel={category}>
                <div className="h-64 animate-pulse rounded-xl bg-dark-card" />
            </RedactorShell>
        );
    }

    if (!card) {
        return <NoFoundNotification message="Ничего не нашёл!" />;
    }

    const statKit = statKits?.find((item) => item.id === card.category?.statKitId);

    return (
        <RedactorShell mode={modeEnum.update} breadcrumbLabel={category}>
            <CardForm
                statKit={statKit}
                {...(createCardKit[category] ?? {})}
                defaultValues={defaultValues}
                mode={modeEnum.update}
                cardId={card.id}
            />
        </RedactorShell>
    );
};

const CreateCard = ({ category }: { category: string }) => {
    const { categories } = useCategories();
    const statKit = categories?.find((item) => item.id === Number(category))?.statKit;

    return (
        <RedactorShell mode={modeEnum.create} breadcrumbLabel={category}>
            <CardForm
                statKit={statKit}
                {...(createCardKit[category] ?? {})}
                mode={modeEnum.create}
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
        return <NoFoundNotification message="Ничего не нашёл!" />;
    }

    if (id != null && Number.isFinite(id) && id > 0) {
        return <UpdateCard id={id} category={category} />;
    }

    return <CreateCard category={category} />;
};
