import { Layout } from "@/component/core";
import { Title } from "@/component/ui/title";
import { Button, StatKitCard, StatBadge } from "@/component/ui";
import { useModal } from "@/lib/hook";
import { statKitService, statService } from "@/service";
import { useMemo } from "react";
import { useMutationRequest } from "@/lib/hook";
import {
    ConfirmModal,
    CreateStatKitModal,
    UpdateStatKitModal,
    NoFoundNotification,
    StatKitLoading,
    CreateStatModal,
} from "@/component/widget";
import { handleRequest, toast_ } from "@/lib/func";
import { Stat, StatKit } from "@/model";

export const StatKits = () => {
    const { open } = useModal();

    const [kits, loading, , { deleteItem, pushItem, updateItem }] =
        useMutationRequest<StatKit>(() =>
            statKitService.list().then((r) => r.statKits ?? [])
        );

    const isEmpty = useMemo(
        () => !loading && kits.length === 0,
        [kits, loading]
    );

    const totalStats = useMemo(
        () => kits.reduce((acc, k) => acc + (k.stats?.length ?? 0), 0),
        [kits]
    );

    /* ---------- Создание набора ---------- */
    const handleCreate = () => {
        open(CreateStatKitModal, {
            onSuccess: (created) => {
                pushItem(created);
                toast_("Набор статов создан");
            },
            onClose: () => { }
        });
    };

    /* ---------- Обновление набора ---------- */
    const handleUpdate = (kit: StatKit) => {
        open(UpdateStatKitModal, {
            statKitId: kit.id,
            onSuccess: (updated) => {
                updateItem(updated);
                toast_("Набор статов обновлён");
            },
            onClose: () => { }
        });
    };

    /* ---------- Удаление набора ---------- */
    const handleDelete = (kit: StatKit) => {
        open(ConfirmModal, {
            title: `Удалить набор "${kit.name}"?`,
            onConfirm: async () => {
                await handleRequest({
                    data: { id: kit.id },
                    fetch: (d) => statKitService.delete(d.id),
                    callback: () => {
                        deleteItem(kit);
                        toast_("Набор статов удалён");
                    },
                });
            },
        });
    };

    /* ---------- Создание стата ---------- */
    const handleCreateStat = () => {
        open(CreateStatModal, {
            onSuccess: () => {
                // статы в наборах обновятся после refetch списка наборов
                // либо при следующем открытии модалки обновления
                toast_("Стат создан");
            },
        });
    };

    const handleDeleteStat = (kit: StatKit, stat: Stat) => {
        open(ConfirmModal, {
            title: `Удалить стат "${stat.name}" из набора "${kit.name}"?`,
            onConfirm: async () => {
                await handleRequest({
                    data: { id: stat.id },
                    fetch: (d) => statService.delete(d.id),
                    callback: () => {
                        updateItem({
                            ...kit,
                            stats:
                                kit.stats?.filter((s) => s.id !== stat.id) ?? [],
                        });
                        toast_("Стат удалён");
                    },
                });
            },
        });
    };

    return (
        <Layout
            breadcrumbs={[
                { label: "Главная", href: "/" },
                { label: "Наборы статов", href: "/stat-kits" },
            ]}
        >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <Title
                        as="h1"
                        size="xl"
                        className="font-bold tracking-tight text-platinum"
                    >
                        Наборы статов
                    </Title>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-text-secondary">
                        Управление наборами статов: создание, редактирование и
                        удаление.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <Button onClick={handleCreate}>Добавить набор</Button>
                    <Button variant="ghost" onClick={handleCreateStat}>
                        Создать стат
                    </Button>
                    <StatBadge label="Наборов" value={kits.length} />
                    <StatBadge label="Статов" value={totalStats} />
                </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {loading ? (
                    <StatKitLoading />
                ) : isEmpty ? (
                    <NoFoundNotification />
                ) : (
                    kits.map((kit) => (
                        <StatKitCard
                            key={kit.id}
                            kit={kit}
                            onUpdate={handleUpdate}
                            onDelete={handleDelete}
                            onDeleteStat={handleDeleteStat}
                        />
                    ))
                )}
            </div>
        </Layout>
    );
};
