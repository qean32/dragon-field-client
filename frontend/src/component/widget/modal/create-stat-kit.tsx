import { StatKitForm } from "@/component/widget/form/modal/stat-kit-form";
import { modeEnum } from "@/pages";
import type { StatKit } from "@/model";

interface Props {
    onClose: () => void;
    onSuccess?: (created: StatKit) => void;
}

export const CreateStatKitModal = ({ onClose, onSuccess }: Props) => (
    <div className="flex flex-col gap-4">
        <h2 className="font-display text-lg sm:text-xl">Новый набор статов</h2>
        <StatKitForm
            mode={modeEnum.create}
            statKitId={0}
            onSuccess={onSuccess}
            onClose={onClose}
        />
    </div>
);
