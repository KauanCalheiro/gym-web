import type { Includeable, Paginatable } from "./api";

export interface Exercise {
    id: number;
    name: string;
    gif: string;
    muscle_group_id: number;
}

export interface ExerciseQuery extends Paginatable, Includeable {
    filter?: {
        id?: number;
        name?: string;
        muscle_group_id?: number;
        'muscleGroup.name'?: string;
        search?: string;
    };
}
