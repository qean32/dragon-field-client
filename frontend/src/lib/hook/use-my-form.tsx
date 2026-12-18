import { zodResolver } from '@hookform/resolvers/zod';
import * as reactHookForm from 'react-hook-form';
import z from 'zod';
import React from 'react';
import { toast_ } from '@/lib/func';

interface UseMyFormOpts<T extends z.ZodTypeAny> {
    defaultValues?: z.infer<T>;
    onInvalid?: (errors: reactHookForm.FieldErrors<any>) => void;
    toastOnError?: boolean;
}

export const useMyForm = <T extends z.ZodTypeAny>(
    schema: T,
    submitCallBack: (data: z.infer<T>) => void,
    opts?: UseMyFormOpts<T>,
) => {
    const form = reactHookForm.useForm({
        mode: 'onChange',
        resolver: zodResolver(schema as unknown as z.ZodType<any, any, any>) as unknown as reactHookForm.Resolver,
        defaultValues: (opts?.defaultValues ?? {}) as unknown as reactHookForm.FieldValues,
    });

    const onSubmit = (data: unknown) => {
        submitCallBack(data as z.infer<T>);
    };

    const onError = React.useCallback(
        (errors: unknown) => {
            const errs = errors as reactHookForm.FieldErrors<any>;
            Object.keys(errs).forEach((key) => {
                form.resetField(key as string);
            });
            console.log(errs);

            opts?.onInvalid?.(errs);
            if (opts?.toastOnError !== false) {
                toast_('Поля заполнены некорректно');
            }
        },
        [form, opts?.onInvalid, opts?.toastOnError],
    );

    const submitHandler = form.handleSubmit(onSubmit, onError);

    return { submitHandler, form, clear: form.reset };
};
