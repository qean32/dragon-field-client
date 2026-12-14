import * as React from 'react';
import { Link } from 'react-router-dom';
import type { Card as CardModel } from '@/model';

interface Props {
    data: CardModel;
    className?: string;
}

export const Header = ({ data, className }: Props) => {
    const crumbs = [
        data.category && { name: data.category.name, href: `/category/${data.category.id}` },
        data.subCategory && { name: data.subCategory.name, href: `/subcategory/${data.subCategory.id}` },
    ].filter((c): c is { name: string; href: string } => !!c?.name?.trim());

    const titleId = React.useId();

    return (
        <header aria-labelledby={titleId} className={className}>
            <h1
                id={titleId}
                className="mb-2 text-3xl font-extrabold tracking-tight text-platinum sm:text-4xl min-[900px]:text-5xl 2xl:text-6xl"
            >
                {data.name}
            </h1>

            {data.subtitle && (
                <p className="text-base text-smoke-dark sm:text-lg">{data.subtitle}</p>
            )}

            {crumbs.length > 0 && (
                <nav aria-label="Хлебные крошки" className="mt-1 text-sm text-smoke-muted">
                    {crumbs.map((c, idx) => (
                        <React.Fragment key={c.href}>
                            {idx > 0 && <span aria-hidden="true"> · </span>}
                            <Link to={c.href} className="hover:underline">
                                {c.name}
                            </Link>
                        </React.Fragment>
                    ))}
                </nav>
            )}
        </header>
    );
};
