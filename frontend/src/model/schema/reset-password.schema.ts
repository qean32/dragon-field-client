import z from "zod";
import { email } from "./core";

export const ResetPasswordSchema = z.object({
    email: email
});

export type ResetPasswordFormSchema = z.infer<typeof ResetPasswordSchema>
