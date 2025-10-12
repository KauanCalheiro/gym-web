<script setup lang="ts">
interface InputPasswordProps {
  placeholder?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

const { placeholder, size = 'md' } = defineProps<InputPasswordProps>()

const value = defineModel<string>()
const show = ref(false)

const toggleShow = () => {
  show.value = !show.value
}
</script>

<template>
    <UInput
        v-model="value"
        :placeholder="placeholder"
        :type="show ? 'text' : 'password'"
        :size="size"
        autocomplete="current-password"
    >
        <template #trailing>
            <UButton
                color="neutral"
                variant="ghost"
                size="xs"
                :icon="show ? 'i-lucide-eye-off' : 'i-lucide-eye'"
                :aria-label="show ? 'Hide password' : 'Show password'"
                @click="toggleShow"
            />
        </template>
    </UInput>
</template>

<style scoped>
::-ms-reveal {
    display: none;
}
</style>
