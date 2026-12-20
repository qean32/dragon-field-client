import z from "zod";
import { confirmPassword, password } from "./core";

export const ChangePasswordSchema = z.object({
    password: password,
    confirmPassword: password
})
    .superRefine(confirmPassword);

export type ChangePasswordFormSchema = z.infer<typeof ChangePasswordSchema>
