interface IFetchError<T = any> extends Error {
    data?: T;
    status?: number;
    statusText?: string;
    statusCode?: number;
    statusMessage?: string;
}

interface FetchError<T = any> extends IFetchError<T> {
}

export interface UseFetchResponse<T> {
    data: globalThis.Ref<T | undefined, T | undefined>
    error: globalThis.Ref<FetchError<any> | undefined, FetchError<any> | undefined>;
    status: globalThis.Ref<number | null, number | null>;
    pending: globalThis.Ref<boolean, boolean>;
    clear: () => void;
    // refresh: (opts?: { force: boolean }) => Promise<AsyncData<T, FetchError<any>>>;
    refetch: () => void; // TODO: check types
}
