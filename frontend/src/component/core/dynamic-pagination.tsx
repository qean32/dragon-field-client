import { cn } from "@/lib/func";
import { useDynamicPagination, type FilterParam } from "@/lib/hook";
import { idType } from "@/model";
import { Fragment } from "react/jsx-runtime";
import { Button } from "../ui";
import { NoFoundNotification } from "../widget";

interface Props<T extends idType> {
    className?: string
    renderItem(item: T): React.ReactNode
    fn: Function
    param: FilterParam
    Loading: React.ComponentType
    ErrorNotification: React.ComponentType
    arrayKey?: string
}

export const DynamicPagination = <T extends idType>({
    className, renderItem, fn, param, ErrorNotification, Loading, arrayKey
}: Props<T>) => {
    const { result, loading, end, next, error } = useDynamicPagination<T>({ fn, param, arrayKey })

    return (
        <>
            {result && <div className={cn('', className)}>
                {result.map(item => (
                    <Fragment key={item.id}>{renderItem(item)}</Fragment>
                ))}
            </div>}
            {loading && <Loading />}
            {result.length == 0 && !loading && <NoFoundNotification message="Ничего не найдено!" />}
            {/* {end && result.length != 0 && <EndNotification />} */}
            {error && <ErrorNotification />}
            {!end && (
                <Button className="mt-5"
                    size="lg"
                    variant="secondary"
                    onClick={next}
                    disabled={loading}
                >
                    Дальше
                </Button>
            )}
        </>
    )
}
