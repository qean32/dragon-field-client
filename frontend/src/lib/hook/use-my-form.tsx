import { zodResolver } from "@hookform/resolvers/zod";
import * as reactHookForm from "react-hook-form";
import z from "zod";
import React from "react";
import { toast_ } from "@/lib/func";

interface UseMyFormOpts<T> {
    defaultValues?: T;
    onInvalid?: (errors: any) => void;
    toastOnError?: boolean;
}

export const useMyForm = <T extends z.ZodTypeAny>(
    schema: T,
    submitCallBack: (data: any) => void,
    opts?: UseMyFormOpts<z.infer<T>>,
) => {
    const uf: any = reactHookForm.useForm;
    const form = uf({
        mode: 'onChange',
        resolver: (zodResolver as any)(schema),
        defaultValues: opts?.defaultValues,
    });

    const onSubmit = (data: any) => {
        submitCallBack(data);
    };

    const onError = React.useCallback(
        (errors: any) => {
            Object.keys(errors).forEach((key) => {
                form.resetField(key);
            });
            console.log(errors);

            opts?.onInvalid?.(errors);
            if (opts?.toastOnError !== false) {
                toast_('Поля заполнены некорректно');
            }
        },
        [form, opts?.onInvalid, opts?.toastOnError],
    );

    const submitHandler = form.handleSubmit(onSubmit, onError);

    return { submitHandler, form, clear: form.reset };
};
