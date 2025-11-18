<script setup lang="ts">
interface TextProps {
    variant?: 'title' | 'subtitle' | 'body' | 'caption';
}

const {
    variant = 'body',
} = defineProps<TextProps>();

const size = computed(() => {
    const map = {
        title: '2xl',
        subtitle: 'lg',
        body: 'md',
        caption: 'sm',
    };

    return map[variant];
});

const weight = computed(() => {
    const map = {
        title: 'bold',
        subtitle: 'normal',
        body: 'normal',
        caption: 'light',
    };

    return map[variant];
});
</script>

<template>
    <p :class="`text-${size} font-${weight}`">
        <slot />
    </p>
</template>
