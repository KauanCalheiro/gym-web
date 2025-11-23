import type { UseFetchOptions } from "#app"
import type { UseFetchResponse } from "~/types/use_fetch"

const {
    token,
} = useAuth()

const runtimeConfig = useRuntimeConfig()
const apiBaseUrl = (runtimeConfig.public.gymApi ?? '') as string

export const useGymApi = async <T>(
    url: string,
    options: UseFetchOptions<any> = {}
): Promise<UseFetchResponse<T>> => {
    return (await useFetch<T | unknown>(url, {
        baseURL: apiBaseUrl,
        headers: {
            Authorization: token.value ? `Bearer ${token.value}` : '',
        },
        ...options,
    }) as unknown) as UseFetchResponse<T>;
}
