import { Layout } from '@/component/core';
import { NoFoundNotification } from '@/component/widget';
import { StatKitForm } from '@/component/widget/form/modal/stat-kit-form';
import { useGetRequest } from '@/lib/hook';
import type { StatKit } from '@/model';
import { useParams } from 'react-router-dom';
import { modeEnum } from './redactor-card';
import { statService } from '@/service';

interface ShellProps {
    mode: modeEnum;
    children: React.ReactNode;
}

const RedactorShell = ({ mode, children }: ShellProps) => (
    <Layout
        maxWidth="max-w-[900px]"
        breadcrumbs={[
            { label: 'Главная', href: '/' },
            { label: 'Наборы статов', href: '/stat-kits' },
            { label: mode === modeEnum.update ? 'Редактирование' : 'Создание' },
        ]}
    >
        <div className="relative">
            <header className="mb-8 flex flex-col gap-2">
                <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl min-[900px]:text-5xl">
                    {mode === modeEnum.update ? 'Редактирование набора статов' : 'Создание набора статов'}
                </h1>
                <div className="mt-1 h-1 w-16 rounded-full bg-linear-to-r from-dragon-magic to-transparent" />
            </header>

            <div className="rounded-2xl bg-dark-primary/60 p-5 shadow-2xl backdrop-blur-sm sm:p-7 2xl:p-9">
                {children}
            </div>
        </div>
    </Layout>
);

const UpdateStatKit = ({ id }: { id: number }) => {
    const { data: kit } = useGetRequest<{ id: number }, StatKit, { id: number }>({
        buildData: (p) => ({ id: p.id }),
        fetch: (d) => statService.get(d.id),
        params: { id },
        enabled: !!id,
    });

    if (!kit) {
        return <NoFoundNotification message="Ничего не нашел!" />;
    }

    return (
        <RedactorShell mode={modeEnum.update}>
            <StatKitForm
                mode={modeEnum.update}
                statKitId={kit.id}
                defaultValues={{
                    name: kit.name,
                    statIds: kit.stats?.map((s) => s.id) ?? [],
                }}
            />
        </RedactorShell>
    );
};

const CreateStatKit = () => (
    <RedactorShell mode={modeEnum.create}>
        <StatKitForm mode={modeEnum.create} statKitId={0} />
    </RedactorShell>
);

export const RedactorStatKit = () => {
    const { id: idParam } = useParams();
    const id = idParam ? Number(idParam) : null;

    if (id != null && Number.isFinite(id)) {
        return <UpdateStatKit id={id} />;
    }

    return <CreateStatKit />;
};
