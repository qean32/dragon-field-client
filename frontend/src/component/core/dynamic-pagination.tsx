import type * as React from 'react';
import { Fragment } from 'react';
import { cn } from '@/lib/func';
import { useDynamicPagination, type FilterParam, type BaseParam } from '@/lib/hook';
import type { idType } from '@/model';
import { Button } from '../ui';
import { NoFoundNotification } from '../widget';

interface Props<T extends idType, P extends BaseParam = FilterParam, R extends object = Record<string, unknown>> {
    className?: string;
    renderItem: (item: T) => React.ReactNode;
    fn: (param: P & { skip: number; take: number }) => Promise<R>;
    param: P;
    arrayKey: keyof R;
    Loading: React.ComponentType;
    ErrorNotification: React.ComponentType<{ error?: unknown }>;
    emptyMessage?: string;
    nextLabel?: string;
    /** Показывать «конец списка». По умолчанию false. */
    showEnd?: boolean;
    EndNotification?: React.ComponentType;
}

export const DynamicPagination = <T extends idType, P extends BaseParam = FilterParam, R extends object = Record<string, unknown>>({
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
}: Props<T, P, R>) => {
    const { result, loading, end, next, error } = useDynamicPagination<T, P, R>({
        fn,
        param: param as P & { take: number },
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

            {/* {loading && <Loading />} */}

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
