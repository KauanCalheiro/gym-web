<script setup lang="ts">
import type { Exercise } from '~/types/exercise';

interface ExerciseCardProps {
    exercise: Exercise;
}

const {
    exercise
} = defineProps<ExerciseCardProps>();
</script>

<template>
    <UButton
        variant="soft"
        color="neutral"
    >
        <div class="flex flex-col gap-2 w-full p-3">
            <ExerciseGif
                :gif="exercise.gif"
            />
            <Text
                variant="subtitle"
                class="mt-2 w-full text-center"
            >
                {{ exercise.name }}
            </Text>
        </div>
    </UButton>
</template>
