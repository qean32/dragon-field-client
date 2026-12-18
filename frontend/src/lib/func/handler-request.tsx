import { toast_ } from './toast';
import { authService } from '@/service';

export interface ParsedError {
    code: string;
    message: string;
}

const WAILS_ERROR_RE = /^([A-Za-z]\w*):\s*([\s\S]*)$/;

export function parseWailsError(e: unknown): ParsedError {
    const raw = e instanceof Error ? e.message : String(e);
    const m = raw.match(WAILS_ERROR_RE);
    if (m) return { code: m[1], message: m[2] };
    return { code: 'Unknown', message: raw };
}

export interface HandleRequestOptions<T, R> {
    data: T;
    fetch: (data: T) => Promise<R>;
    callback?: (data: R) => void;
    errcallback?: (error: ParsedError) => void;
    signal?: AbortSignal;
}

export async function handleRequest<T, R>({
    data,
    fetch,
    callback,
    errcallback,
    signal,
}: HandleRequestOptions<T, R>): Promise<R | undefined> {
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
}
