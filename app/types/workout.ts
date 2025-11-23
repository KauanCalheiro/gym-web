import type { Includeable, Paginatable } from "./api";
import type { WorkoutExercise } from "./workout_exercise";

export interface Workout {
  id: number;
  name: string;
  workout_exercises?: WorkoutExercise[];
}

export interface WorkoutQuery extends Paginatable, Includeable {
  filter?: {
    id?: number;
    name?: string;
    user_id?: number;
    search?: string;
  };
}
