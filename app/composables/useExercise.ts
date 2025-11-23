import type { ExerciseQuery } from "~/types/exercise"

export const useExercise = () => {

    const getAll = async (query?: ExerciseQuery) => {
         return await useGymApi('/exercise', {
            method: 'GET',
            query,
        })
    }

    const get = async (id: string) => {
        return await useGymApi(`/exercise/${id}`, {
            method: 'GET',
        })
    }

    return {
        getAll,
        get,
    }
}
