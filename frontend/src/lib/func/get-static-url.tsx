const STATIC_BASE_URL = import.meta.env.VITE_STATIC_URL ?? 'http://localhost:8080/';

export const getStaticUrl = (img: string): string => {
    if (!img) return '';
    if (img.startsWith('blob:') || img.startsWith('data:') || /^https?:\/\//i.test(img)) {
        return img;
    }
    return STATIC_BASE_URL.replace(/\/+$/, '') + '/' + img.replace(/^\/+/, '');
};
