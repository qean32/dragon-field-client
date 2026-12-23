import z from "zod";
import { name } from "./core";

export const TagsSchema = z.object({
    name: name,
});

export type TagsFormSchema = z.infer<typeof TagsSchema>;
