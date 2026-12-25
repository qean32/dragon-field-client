import { useCallback } from 'react';
import { Button } from '@/component/ui';
import { downloadJson, toast_, cn } from '@/lib/func';

interface Props {
    data: unknown;
    filename: string;
    label?: string;
    showLabel?: boolean;
    className?: string;
    onDownloaded?: () => void;
}

export const DownloadJsonButton = ({
    data,
    filename,
    label = 'Скачать JSON',
    showLabel = true,
    className,
    onDownloaded,
}: Props) => {
    const handleDownload = useCallback(() => {
        const base = filename.replace(/\.json$/i, '');
        downloadJson(data, `${base}.json`);
        toast_('JSON скачан');
        onDownloaded?.();
    }, [data, filename, onDownloaded]);

    return (
        <Button
            variant="secondary"
            size="sm"
            onClick={handleDownload}
            aria-label={label}
            title={label}
            className={cn('shrink-0 gap-1.5 w-fit', className)}
        >
            {showLabel && (
                <span className="hidden sm:inline">{label}</span>
            )}
        </Button>
    );
};
