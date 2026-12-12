import { Select } from '@/component/ui';
import { statKitService } from '@/service';
import { useGetRequest } from '@/lib/hook';
import { StatKit } from '@/model';
import { StatKitListResult } from '../../../../../bindings/dfclient/pkg/service';
import { optionInterface } from './option';

interface Props {
    name?: string;
    title?: string;
    className?: string;
}

export const StatKitSelect = ({
    name = 'statKitId',
    title = 'Набор статов',
    className,
}: Props) => {
    const { data } = useGetRequest<unknown, StatKitListResult, unknown>({
        buildData: () => ({}),
        fetch: () => statKitService.list({ take: 100 }),
        params: {},
    });

    const options: optionInterface[] =
        data?.statKits?.map((k: StatKit) => ({
            value: k.id,
            label: k.name,
        })) ?? [];

    return (
        <Select
            icon={<span>⚙️</span>}
            name={name}
            title={title}
            options={options}
            anyLabel="Без набора"
            className={className}
        />
    );
};
