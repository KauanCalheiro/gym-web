import type { UseFetchOptions } from "#app"

const {
    token,
} = useAuth()

const runtimeConfig = useRuntimeConfig()
const apiBaseUrl = (runtimeConfig.public.gymApi ?? '') as string

export const useGymApi = async (url: string, options: UseFetchOptions<any> = {}) => {
    return await useFetch(url, {
        baseURL: apiBaseUrl,
        headers: {
            Authorization: token.value ? `Bearer ${token.value}` : '',
        },
        ...options,
    })
}
