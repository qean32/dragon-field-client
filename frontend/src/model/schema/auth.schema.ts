import z from "zod";
import { email, password } from "./core";

export const AuthSchema = z.object({
    email: email,
    password: password
});

export type AuthFormSchema = z.infer<typeof AuthSchema>
