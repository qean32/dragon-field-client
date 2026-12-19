import type * as React from 'react';
import { Fragment } from 'react';
import { cn } from '@/lib/func';
import { useDynamicPagination, type BaseParam } from '@/lib/hook';
import type { idType } from '@/model';
import { Button } from '../ui';
import { NoFoundNotification } from '../widget';

interface Props<
    ItemType extends idType,
    ParamsType extends object,
    ResultType extends object,
> {
    className?: string;

    renderItem: (item: ItemType) => React.ReactNode;
    fatchFn: (param: ParamsType & BaseParam) => Promise<ResultType>;
    param: ParamsType & BaseParam;

    arrayKey: keyof ResultType & string;
    totalKey?: keyof ResultType & string;

    Loading: React.ComponentType;
    ErrorNotification: React.ComponentType<{ error?: unknown }>;
    EndNotification?: React.ComponentType;
}

export const DynamicPagination = <
    ItemType extends idType,
    ParamsType extends object,
    ResultType extends object,
>({
    className,
    renderItem,
    fatchFn,
    param,
    ErrorNotification,
    arrayKey,
    totalKey = "total" as keyof ResultType & string,
    EndNotification,
}: Props<ItemType, ParamsType, ResultType>) => {
    const { result, loading, end, next, error } = useDynamicPagination<
        ItemType,
        ParamsType & BaseParam,
        ResultType,
        typeof arrayKey,
        typeof totalKey
    >({
        fn: fatchFn,
        param,
        arrayKey,
        totalKey,
    });

    const items = result ?? [];
    const isEmpty = items.length === 0;
    const showNext = !end;

    return (
        <div className={cn(className)} aria-busy={loading}>
            {items.length > 0 && (
                <div>
                    {items.map((item) => (
                        <Fragment key={item.id}>{renderItem(item)}</Fragment>
                    ))}
                </div>
            )}

            {isEmpty && !loading && !error && (
                <NoFoundNotification message={"Ничего не найденно!"} />
            )}

            {error && <ErrorNotification error={error} />}

            {end && !isEmpty && EndNotification && <EndNotification />}

            {showNext && (
                <Button
                    type="button"
                    className="mt-5"
                    size="lg"
                    variant="secondary"
                    onClick={next}
                    disabled={loading}
                >
                    Дальше
                </Button>
            )}
        </div>
    );
};
