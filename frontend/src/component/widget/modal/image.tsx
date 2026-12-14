interface Props {
    src: string;
    alt: string;
}

export const ImageModal = ({ src, alt }: Props) => {

    return (
        <img
            src={src}
            alt={alt}
            className="mx-auto h-auto max-h-[80vh] w-auto max-w-full rounded-lg object-contain"
        />
    );
};
