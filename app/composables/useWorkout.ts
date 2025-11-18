import type { WorkoutQuery } from "~/types/workout"

export const useWorkout = () => {
    const getAll = async (query?: WorkoutQuery) => {
        return await useGymApi('/workout', {
            method: 'GET',
            query,
        })
        // return await useFetch('/api/workouts', {
        //     method: 'GET',
        //     query,
        // })
    }

    return {
        getAll,
    }
}
