<script setup lang="ts">
interface ButtonReturnProps {
    to?: string;
}

const {
    to,
} = defineProps<ButtonReturnProps>();

const handleClick = () => {
    if (!to) {
        return history.back();
    }

    navigateTo(to);
};
</script>

<template>
    <UButton
        color="neutral"
        variant="ghost"
        class="flex justify-center items-center"
        icon="solar:round-alt-arrow-left-bold"
        square
        @click="handleClick"
    >
        <slot />
    </UButton>
</template>
