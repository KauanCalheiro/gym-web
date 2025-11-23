import type { string } from "zod"

export interface Paginatable {
    page?: {
        number?: number
        size?: number
    }
}

export interface Includeable {
    include?: string | string[]
}

interface PaginationLinks {
    first: string | null
    last: string | null
    prev: string | null
    next: string | null
}

interface PaginationMetaLink {
    url: string | null
    label: string
    page: number | null
    active: boolean
}

interface PaginationMeta {
    current_page: number
    from: number | null
    last_page: number
    links: PaginationMetaLink[]
}

export interface Paginated<T>{
    data: T
    links: PaginationLinks
    meta: PaginationMeta
}
