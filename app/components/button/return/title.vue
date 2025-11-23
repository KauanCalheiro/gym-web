<script setup lang="ts">

interface ButtonReturnTitleProps {
    to?: string;
    title: string;
}

const {
    to,
    title,
} = defineProps<ButtonReturnTitleProps>();
</script>

<template>
        <div class="flex gap-1 items-center">
            <ButtonReturn
                :to="to"
            />
            <Text variant="title">
                {{ title }}
            </Text>
        </div>
</template>
