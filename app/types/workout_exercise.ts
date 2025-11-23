import type { Includeable, Paginatable } from "./api";
import type { Exercise } from "./exercise";

export interface WorkoutExercise {
    id: number;
    exercise_id: number;
    workout_id: number;
    sets: number;
    reps: number;
    weight: number;
    exercise?: Exercise
}
