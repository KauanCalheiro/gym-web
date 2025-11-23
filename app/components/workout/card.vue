<script setup lang="ts">
import type { Workout } from '~/types/workout';

interface WorkoutCardProps {
    workout: Workout;
}

const {
    workout,
} = defineProps<WorkoutCardProps>();
</script>

<template>
    <UButton
        :to="`/workout/${workout.id}/exercises`"
        color="neutral"
        variant="soft"
    >
        <Text
            variant="subtitle"
            class="text-center"
        >
           {{ workout.name }}
        </Text>
    </UButton>
</template>
