<script setup lang="ts">
import type { ToasterProps } from '@nuxt/ui';

const toaster = ref<ToasterProps>({
    position: 'bottom-center',
    expand: false,
})
</script>

<template>
    <UApp
        :toaster="toaster"
    >
        <NuxtLayout>
            <NuxtPage />
        </NuxtLayout>
    </UApp>
</template>
