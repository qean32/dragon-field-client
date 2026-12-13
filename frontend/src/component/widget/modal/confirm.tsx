import { LogoIcon } from "@/assets/icon";
import { Button } from "@/component/ui";

interface Props {
    title: string;
    onConfirm: () => void;
    onClose: () => void;
}

export const ConfirmModal = ({ title, onConfirm, onClose }: Props) => (
    <div className="flex flex-col gap-4">
        <h2 className="wrap-break-word font-display text-lg sm:text-xl">{title}</h2>
        <LogoIcon />
        <div className="flex flex-wrap justify-end gap-2">
            <Button variant="ghost" type="button" onClick={onClose}>Отмена</Button>
            <Button variant="danger" onClick={onConfirm}>Делай</Button>
        </div>
    </div>
);
