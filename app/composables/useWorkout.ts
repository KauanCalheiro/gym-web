import type { Includeable, Paginated } from "~/types/api"
import type { Workout, WorkoutQuery } from "~/types/workout"

export const useWorkout = () => {
    const getAll = async (query?: WorkoutQuery) => {
        return await useGymApi<Paginated<Workout[]>>('/workout', {
            method: 'GET',
            query,
        })
    }

    const get = async (id: number, query?: Includeable) => {
        return await useGymApi<Workout>(`/workout/${id}`, {
            method: 'GET',
            query,
        })
    }

    return {
        getAll,
        get,
    }
}
