import z from "zod";

export const ComplitedSchema = z.object({
    AttributePatternId: z.coerce.number().int().positive(),
    attributes: z.string().optional(),
});

export type ComplitedFormSchema = z.infer<typeof ComplitedSchema>;
