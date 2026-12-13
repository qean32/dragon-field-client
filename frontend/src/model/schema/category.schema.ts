import z from "zod";

export const statKitIdSchema = z
    .number()
    .int()
    .positive()
    .nullable()
    .optional()
    .transform((v) => v ?? null);

export const categorySchema = z.object({
    name: z.string(),
    statKitId: statKitIdSchema,
});

export const subCategorySchema = z.object({
    id: z.number().int(),
    name: z.string(),
    categoryId: z.number().int(),
    category: categorySchema.nullish(),
});

export type categoryFormSchema = z.infer<typeof categorySchema>;
export type subCategoryFormSchema = z.infer<typeof subCategorySchema>;
