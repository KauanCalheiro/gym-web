<script setup lang="ts">
interface ButtonReturnProps {
    to?: string;
}

const {
    to,
} = defineProps<ButtonReturnProps>();

const router = useRouter()

const handleClick = () => {
    if (!to) {
        return router.back();
    }

    router.push(to)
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
