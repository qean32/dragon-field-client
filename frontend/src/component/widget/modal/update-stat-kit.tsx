import { StatKitForm } from "@/component/widget/form/modal/stat-kit-form";
import { useGetRequest } from "@/lib/hook";
import { modeEnum } from "@/pages";
import { statKitService } from "@/service";
import type { StatKit } from "@/model";

interface Props {
    statKitId: number;
    onClose: () => void;
    onSuccess?: (updated: StatKit) => void;
}

export const UpdateStatKitModal = ({
    statKitId,
    onClose,
    onSuccess,
}: Props) => {
    const { data: kit, loading } = useGetRequest<
        { id: number },
        StatKit,
        { id: number }
    >({
        buildData: (p) => ({ id: p.id }),
        fetch: (d) => statKitService.get(d.id),
        params: { id: statKitId },
        enabled: !!statKitId,
    });

    if (loading || !kit) {
        return (
            <div className="flex items-center justify-center py-10">
                Загрузка
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-4">
            <h2 className="font-display text-lg sm:text-xl">
                Редактирование набора
            </h2>
            <StatKitForm
                mode={modeEnum.update}
                statKitId={kit.id}
                defaultValues={{
                    name: kit.name,
                    statIds: kit.stats?.map((s) => s.id) ?? [],
                }}
                onSuccess={onSuccess}
                onClose={onClose}
            />
        </div>
    );
};
