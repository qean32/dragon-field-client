interface Props {
    src: string;
    alt: string;
    onClose: () => void;
}

export const ImageModal = ({ src, alt }: Props) => {
    return (
        <img
            src={src}
            alt={alt}
            className="max-w-full max-h-[80vh] w-auto h-auto object-contain rounded-lg"
        />
    );
};
