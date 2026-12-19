import z from 'zod';

export const statName = z
    .string({
        error: (issue) =>
            issue.input === undefined ? 'Название стата обязательно' : undefined,
    })
    .min(2, { message: 'Минимальная длина - 2' })
    .max(100, { message: 'Максимальная длина - 100' });

export const statDescription = z
    .string()
    .max(1000, { message: 'Максимальная длина - 1000' })
    .optional()
    .default('');

export const statFormula = z
    .string()
    .max(2000, { message: 'Максимальная длина - 2000' })
    .optional()
    .default('');

export const statSchema = z.object({
    name: statName,
    description: statDescription,
    formula: statFormula,
});

export const statKitSchema = z.object({
    name: z
        .string({
            error: (issue) =>
                issue.input === undefined
                    ? 'Название набора обязательно'
                    : undefined,
        })
        .min(2, { message: 'Минимальная длина - 2' })
        .max(100, { message: 'Максимальная длина - 100' }),
    statIds: z
        .array(z.number().int().positive())
        .default([])
        .refine((ids) => new Set(ids).size === ids.length, {
            message: 'Статы не должны повторяться',
        }),
});

export type statFormSchema = z.infer<typeof statSchema>;
export type statKitFormSchema = z.infer<typeof statKitSchema>;
