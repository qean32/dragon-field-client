import { FileValue } from "@/model";
import { FileUploadInput } from "../../../bindings/dfclient/pkg/service";
import { fileToDataUrl } from "./file-to-data-url";

export const isFileUploadInput = (v: unknown): v is FileUploadInput => {
    if (!v || typeof v !== "object") return false;
    const o = v as Record<string, unknown>;
    return (
        typeof o.filename === "string" &&
        typeof o.mimeType === "string" &&
        (typeof o.content === "string" || o.content === null)
    );
};

export const isDataUrl = (s: string): boolean => s.startsWith("data:");

export const isUrlLike = (s: string): boolean =>
    s.startsWith("/") || /^https?:\/\//i.test(s);

export const fileToUploadInput = async (file: File): Promise<FileUploadInput> => {
    const dataUrl = await fileToDataUrl(file);
    const base64 = dataUrl.split(",", 2)[1] ?? "";
    return { filename: file.name, mimeType: file.type, content: base64 };
};

export const toUploadInput = async (v: FileValue): Promise<FileUploadInput | string> => {
    if (typeof v === "string") {
        return v;
    }

    if (v instanceof File) {
        return fileToUploadInput(v);
    }

    if (isFileUploadInput(v)) {
        if (v.content) {
            return v;
        }

        if (isUrlLike(v.filename)) {
            try {
                const res = await fetch(v.filename);
                const blob = await res.blob();
                const dataUrl = await fileToDataUrl(new File([blob], v.filename));
                const base64 = dataUrl.split(",", 2)[1] ?? "";
                return { filename: v.filename, mimeType: v.mimeType, content: base64 };
            } catch (e) {
                console.error("Failed to fetch remote image for upload:", e);
                return v;
            }
        }

        return v;
    }

    return v;
};

const STATIC_PREFIX = "/uploads";

export const fileValueToPreview = (v: FileValue | null | undefined): string | null => {
    if (!v) return null;

    if (v instanceof File) return URL.createObjectURL(v);

    if (typeof v === "string") {
        if (isDataUrl(v)) return v;
        if (isUrlLike(v)) return v;
        return `${STATIC_PREFIX}/${v}`;
    }

    if (isFileUploadInput(v)) {
        if (v.content) {
            if (isDataUrl(v.content)) return v.content;
            return `data:${v.mimeType};base64,${v.content}`;
        }
        if (isUrlLike(v.filename)) return v.filename;
        return `${STATIC_PREFIX}/${v.filename}`;
    }

    return null;
};
