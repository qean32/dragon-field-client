import { useParams } from 'react-router-dom';
import { Card as CardItem, GalleryCard, Slider } from '@/component/ui';
import { Layout } from '@/component/core';
import { Credits, Description, Header, Left, Stats } from '@/component/widget/card';
import { Comments } from '@/component/widget/comment';
import { NoFoundNotification } from '@/component/widget';
import type { Card as CardModel } from '@/model';
import { cardService } from '@/service';
import { useGetRequest } from '@/lib/hook';

export const Card = () => {
    const { id } = useParams();
    const cardId = Number(id);
    const hasValidId = !!id && Number.isFinite(cardId) && cardId > 0;

    const { data: card, loading } = useGetRequest<{ id: number }, CardModel, { id: number }>({
        buildData: (p) => ({ id: p.id }),
        fetch: (d) => cardService.get(d.id),
        params: { id: cardId },
        depsKey: id,
        enabled: hasValidId,
    });

    if (loading) {
        return (
            <Layout maxWidth="max-w-[1400px]">
                <div className="h-96 animate-pulse rounded-xl bg-dark-card" />
            </Layout>
        );
    }

    if (!card) {
        return <NoFoundNotification message="Карточка не найдена" />;
    }

    return (
        <Layout
            maxWidth="max-w-[1400px]"
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: card.category?.name ?? 'Карточки', href: '/cards' },
                { label: card.name },
            ]}
        >
            <div className="grid grid-cols-1 gap-6 min-[900px]:grid-cols-[260px_1fr] min-[900px]:gap-8 2xl:grid-cols-[320px_1fr] 2xl:gap-10">
                <Left card={card} />

                <div className="flex min-w-0 flex-col gap-6">
                    <Header data={card} />

                    <Stats
                        rating={card.rating}
                        votes={card.votes}
                        tags={card.tags ?? []}
                    />

                    <Description description={card.description} />

                    {card.gallery?.length ? (
                        <Slider title="Галерея">
                            {card.gallery.map((image, index) => (
                                <GalleryCard
                                    key={`${index}-${image}`}
                                    image={image}
                                    alt={`${card.name} - ${index + 1}`}
                                />
                            ))}
                        </Slider>
                    ) : null}

                    {card.related?.length ? (
                        <Slider title="Связанное">
                            {card.related.map((item) => (
                                <CardItem key={item.id} data={item} variant="slider" />
                            ))}
                        </Slider>
                    ) : null}

                    {card.author && <Credits author={card.author} />}

                    <Comments
                        key={card.id}
                        cardId={card.id}
                        initialComments={card.comments}
                    />
                </div>
            </div>
        </Layout>
    );
};
