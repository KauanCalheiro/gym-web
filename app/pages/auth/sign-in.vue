<script setup lang="ts">
definePageMeta({
    layout: 'login',
    auth: false
});

const { status } = useAuth()

const redirectAuthenticated = () => {
    if (status.value === 'authenticated') {
        navigateTo('/');
    }
};

redirectAuthenticated();
</script>

<template>
    <SignInForm />
</template>
