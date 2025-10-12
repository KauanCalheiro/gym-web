<script setup lang="ts">
definePageMeta({
    layout: 'login',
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
    <div class="w-full max-w-md">
        <LoginHeader />
        <LoginMain />
        <LoginFooter />
    </div>
</template>
