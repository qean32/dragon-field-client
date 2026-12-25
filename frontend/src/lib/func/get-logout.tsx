import { authService } from "@/service";
import { useUser } from "@/store";
import React from "react";
import { handleRequest } from "./handler-request";
import { toast_ } from "./toast";

export const getLogout = () => {
    const { clear } = useUser();
    const [loggingOut, setLoggingOut] = React.useState(false);

    const logout = React.useCallback(async () => {
        if (loggingOut) return;
        setLoggingOut(true);
        try {
            await handleRequest<null, void>({
                data: null,
                fetch: () => authService.logout(),
                callback: () => {
                    clear();
                    toast_('Вы покинули нас');
                },
                errcallback: () => {
                    clear();
                    toast_('Вы покинули нас');
                },
            });
        } finally {
            setLoggingOut(false);
        }
    }, [loggingOut, clear]);

    return logout
}
