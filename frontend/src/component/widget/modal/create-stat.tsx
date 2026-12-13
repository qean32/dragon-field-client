import { StatForm } from "@/component/widget/form/modal/stat";
import type { Stat } from "@/model";

interface Props {
    onClose: () => void;
    onSuccess?: (created: Stat) => void;
}

export const CreateStatModal = ({ onClose, onSuccess }: Props) => (
    <div className="flex flex-col gap-4">
        <h2 className="font-display text-lg sm:text-xl">Новый стат</h2>
        <StatForm onClose={onClose} onSuccess={onSuccess} />
    </div>
);
