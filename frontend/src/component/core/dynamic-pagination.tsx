import type * as React from 'react';
import { Fragment } from 'react';
import { cn } from '@/lib/func';
import { useDynamicPagination, type FilterParam } from '@/lib/hook';
import type { idType } from '@/model';
import { Button } from '../ui';
import { NoFoundNotification } from '../widget';

interface Props<T extends idType> {
    className?: string;
    renderItem: (item: T) => React.ReactNode;
    fn: (param: FilterParam) => Promise<T[]>;
    param: FilterParam;
    Loading: React.ComponentType;
    ErrorNotification: React.ComponentType<{ error?: unknown }>;
    arrayKey?: string;
    emptyMessage?: string;
    nextLabel?: string;
    /** Показывать «конец списка». По умолчанию false. */
    showEnd?: boolean;
    EndNotification?: React.ComponentType;
}

export const DynamicPagination = <T extends idType>({
    className,
    renderItem,
    fn,
    param,
    Loading,
    ErrorNotification,
    arrayKey,
    emptyMessage = 'Ничего не найдено!',
    nextLabel = 'Дальше',
    showEnd = false,
    EndNotification,
}: Props<T>) => {
    const { result, loading, end, next, error } = useDynamicPagination<T>({
        fn,
        param,
        arrayKey,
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

            {loading && <Loading />}

            {isEmpty && !loading && !error && (
                <NoFoundNotification message={emptyMessage} />
            )}

            {error && <ErrorNotification error={error} />}

            {showEnd && end && !isEmpty && EndNotification && <EndNotification />}

            {showNext && (
                <Button
                    type="button"
                    className="mt-5"
                    size="lg"
                    variant="secondary"
                    onClick={next}
                    disabled={loading}
                >
                    {loading ? 'Загрузка…' : nextLabel}
                </Button>
            )}
        </div>
    );
};
