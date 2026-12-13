import { getStaticUrl } from "@/lib/func";
import { useModal } from "@/store";
import { ImageModal } from "@/component/widget/modal";

interface Props {
    image: string;
    alt: string;
}

export const GalleryCard = ({ image, alt }: Props) => {
    const { open } = useModal();
    const src = getStaticUrl(image);

    return (
        <div
            className="w-36 shrink-0 snap-start cursor-pointer group sm:w-45 2xl:w-52"
            onClick={() => open(ImageModal, { src, alt })}
        >
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl bg-dark-card">
                <img
                    src={src}
                    alt={alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:opacity-70 opacity-100"
                />
            </div>
        </div>
    );
};
