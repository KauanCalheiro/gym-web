<script setup lang="ts">
const {
    getAll
} = useWorkout();

const {
    data,
} = await getAll();
</script>

<template>
    <Text variant="title">
        {{ $t('workout.title') }}
    </Text>
    <WorkoutGrid
        :workouts="data.data"
    />
</template>
