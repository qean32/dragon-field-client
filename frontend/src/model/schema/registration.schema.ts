import z from "zod";
import { email, password, name } from "./core";

export const RegistrationSchema = z.object({
    password: password,
    email: email,
    name: name
})

export type RegistrationFormSchema = z.infer<typeof RegistrationSchema>
