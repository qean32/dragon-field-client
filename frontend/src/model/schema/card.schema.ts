import z from "zod";
import { FileUploadInput } from "../../../bindings/dfclient/pkg/service";
import { description, name, subtitle, tags } from "./core";

export type FileValue = File | FileUploadInput | string;

export const fileUploadInputSchema = z.object({
    filename: z.string().min(1),
    mimeType: z.string().min(1),
    content: z.string().nullable(),
});

export const fileValueSchema = z.union([
    z.instanceof(File),
    fileUploadInputSchema,
    z.string().min(1),
]);

export const cardSchema = z.object({
    categoryId: z.number().int().positive(),
    subCategoryId: z.number().int().positive(),

    name,
    subtitle,
    description,

    label: fileValueSchema.nullable(),
    gallery: z.array(fileValueSchema).nullable(),

    tagIds: tags,
    relatedIds: tags,

    attributes: z.string().default("{}"),
});

export type cardFormSchema = z.infer<typeof cardSchema>;
