<script setup lang="ts">
const value = defineModel<string>()
const show = ref(false)

const toggleShow = () => {
  show.value = !show.value
}
</script>

<template>
    <UInput
        v-model="value"
        :type="show ? 'text' : 'password'"
        autocomplete="current-password"
    >
        <template #trailing>
            <UButton
                color="neutral"
                variant="ghost"
                :icon="show ? 'solar:eye-closed-bold' : 'solar:eye-bold'"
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
