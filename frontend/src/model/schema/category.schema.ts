import z from "zod";

export const AttributePatternIdSchema = z
    .number()
    .int()
    .positive()
    .nullable()
    .optional()
    .transform((v) => v ?? null);

export const CategorySchema = z.object({
    name: z.string(),
    AttributePatternId: AttributePatternIdSchema,
});

export const SubCategorySchema = z.object({
    id: z.number().int(),
    name: z.string(),
    categoryId: z.number().int(),
    category: CategorySchema.nullish(),
});

export type CategoryFormSchema = z.infer<typeof CategorySchema>;
export type SubCategoryFormSchema = z.infer<typeof SubCategorySchema>;
