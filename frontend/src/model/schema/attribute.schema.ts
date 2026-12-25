import z from 'zod';

export const AttributeName = z
    .string({
        error: (issue) =>
            issue.input === undefined ? 'Название атрибута обязательно' : undefined,
    })
    .min(2, { message: 'Минимальная длина - 2' })
    .max(100, { message: 'Максимальная длина - 100' });

export const AttributeFormulaName = z
    .string({
        error: (issue) =>
            issue.input === undefined
                ? 'Имя формулы обязательно'
                : undefined,
    })
    .min(2, { message: 'Минимальная длина - 2' })
    .max(100, { message: 'Максимальная длина - 100' });

export const statDescription = z
    .string()
    .max(1000, { message: 'Максимальная длина - 1000' })
    .optional()
    .default('');

export const AttributeFormula = z
    .string()
    .max(2000, { message: 'Максимальная длина - 2000' })
    .optional()
    .default('');

export const AttributeSchema = z.object({
    name: AttributeName,
    formulaName: AttributeFormulaName,
    description: statDescription,
    formula: AttributeFormula,
});

export const AttributePatternSchema = z.object({
    name: z
        .string({
            error: (issue) =>
                issue.input === undefined
                    ? 'Название набора обязательно'
                    : undefined,
        })
        .min(2, { message: 'Минимальная длина - 2' })
        .max(100, { message: 'Максимальная длина - 100' }),
    attributeIds: z
        .array(z.number().int().positive())
        .default([])
        .refine((ids) => new Set(ids).size === ids.length, {
            message: 'Атрибуты не должны повторяться',
        }),
});

export type AttributeFormSchema = z.infer<typeof AttributeSchema>;
export type AttributePatternFormSchema = z.infer<typeof AttributePatternSchema>;
