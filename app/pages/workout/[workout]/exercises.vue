<script setup lang="ts">
const workoutId = (useRoute().params.workout as string);

const {
    get: getWorkout
} = useWorkout();

const {
    data: workout,
} = await getWorkout(
    Number(workoutId),
    { include: ['workout_exercises.exercise'] }
);

</script>

<template>
    <div>
        <ButtonReturnTitle
            :title="$t('workout.exercise.title', { workoutId })"
            class="mb-4"
        />

        <div class="flex flex-col gap-4">
            <ExerciseCard
                v-for="workout_exercise in workout!.workout_exercises"
                :exercise="workout_exercise.exercise!"
            />
        </div>
    </div>
</template>
