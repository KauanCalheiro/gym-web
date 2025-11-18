import type { Includeable, Paginatable } from "./api";

export interface Workout {
  id: string;
  name: string;
}

export interface WorkoutQuery extends Paginatable, Includeable {
  filter?: {
    id?: number;
    name?: string;
    user_id?: number;
    search?: string;
  };
}
