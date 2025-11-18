export interface Paginatable {
    page?: {
        number?: number
        size?: number
    }
}

export interface Includeable {
    include?: string
}
