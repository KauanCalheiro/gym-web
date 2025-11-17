<script setup lang="ts">
interface TextProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  weight?: 'light' | 'normal' | 'medium' | 'bold';
}

const {
    size = 'md',
    weight = 'normal',
} = defineProps<TextProps>();
</script>

<template>
    <p :class="`text-${size} font-${weight}`">
        <slot />
    </p>
</template>
