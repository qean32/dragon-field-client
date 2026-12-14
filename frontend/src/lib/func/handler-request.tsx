import { toast_ } from '@/lib/func';
import { authService } from '@/service';

type ParsedError = { code: string; message: string };

const WAILS_ERROR_RE = /^([A-Za-z]\w*):\s*([\s\S]*)$/;

function parseWailsError(e: unknown): ParsedError {
    const raw = e instanceof Error ? e.message : String(e);
    const m = raw.match(WAILS_ERROR_RE);
    if (m) return { code: m[1], message: m[2] };
    return { code: 'Unknown', message: raw };
}

type ArgsType<T, R> = {
    fetch: (data: T) => Promise<R>;
    data: T;
    callback?: (data: R) => void;
    errcallback?: (error: ParsedError) => void;
    signal?: AbortSignal;
};

export const handleRequest = async <T, R>({
    data,
    fetch,
    callback,
    errcallback,
    signal,
}: ArgsType<T, R>): Promise<R | undefined> => {
    const run = async (retried: boolean): Promise<R | undefined> => {
        if (signal?.aborted) return undefined;

        try {
            const response = await fetch(data);
            callback?.(response);
            return response;
        } catch (err) {
            const parsed = parseWailsError(err);

            if (parsed.code === 'Unauthenticated' && !retried && !signal?.aborted) {
                try {
                    await authService.refresh();
                } catch (refreshErr) {
                    console.error('refresh failed:', refreshErr);
                    errcallback?.(parsed);
                    toast_(parsed.message);
                    return undefined;
                }
                return run(true);
            }

            console.error('error:', parsed.code, parsed.message);
            errcallback?.(parsed);
            toast_(parsed.message);
            return undefined;
        }
    };

    return run(false);
};
