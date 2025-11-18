<script setup lang="ts">
import type { Workout } from '~/types/workout';

interface WorkoutGridProps {
    workouts: Workout[];
}

const {
    workouts = [],
} = defineProps<WorkoutGridProps>();
</script>

<template>
    <div class="grid grid-cols-2 gap-6">
        <div
            v-for="workout in workouts"
            :key="workout.id"
        >
            <WorkoutCard
                :workout="workout"
                class="w-full h-full"
            />
        </div>
    </div>
</template>
