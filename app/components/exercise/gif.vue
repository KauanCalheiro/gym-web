<script setup lang="ts">
interface ExerciseGifProps {
    gif: string;
}

const {
    gif
} = defineProps<ExerciseGifProps>();

const gifExists = () => {
    if (!gif) {
        return false;
    }

    return false;
};
</script>

<template>
    <div class="w-full h-48 rounded-md bg-accented">
        <!-- TODO: put the real exercises later -->
        <img
            v-if="gifExists()"
            :src="gif"
            alt="Exercise GIF"
            class="w-full h-auto rounded-md"
        />
        <div
            v-else
            class="h-full rounded-md flex items-center justify-center"
        >
            <UIcon name="line-md:coffee-half-empty-filled-loop" size="100" />
        </div>
    </div>
</template>
