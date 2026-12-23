import z from "zod";
import { tags, name } from "./core";

export const FilterSchema = z.object({
    tags: tags.optional(),
    categoryId: z.number().int().positive().optional(),
    subCategoryId: z.number().int().positive().optional(),
    search: name.optional(),
});

export type FilterFormSchema = z.infer<typeof FilterSchema>;
