import z from "zod";
import { email, password, name } from "./core";

export const RegistrationSchema = z.object({
    password: password,
    email: email,
    name: name,
    terms: z.boolean().refine((v) => v === true, {
        message: 'Нужно согласиться с условиями конфиденциальности',
    }),
})

export type RegistrationFormSchema = z.infer<typeof RegistrationSchema>
