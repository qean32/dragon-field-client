import z from "zod";
import { email, password, name } from "./core";

export const registrationSchema = z.object({
    password: password,
    email: email,
    name: name,
    terms: z.boolean().refine((v) => v === true, {
        message: 'Нужно согласиться с условиями конфиденциальности',
    }),
})

export type registrationFormSchema = z.infer<typeof registrationSchema>
