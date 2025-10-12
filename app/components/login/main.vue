<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui';
import { loginSchema, type LoginSchema } from '~/schemas/login';

const { signIn } = useAuth();

const schema = loginSchema;

const state = reactive<LoginSchema>({
    email: '',
    password: '',
});

const loading = ref(false);

const onSubmit = async (event: FormSubmitEvent<LoginSchema>) => {
    try {
        loading.value = true;
        await signIn(event.data);
    } catch (error: any) {
        const errorMessage = error?.data?.error;
        useToaster().error({
            description: errorMessage,
        });
    } finally {
        loading.value = false;
    }
}
</script>

<template>
    <UCard>
        <UForm
            :schema="schema"
            :state="state"
            @submit="onSubmit"
        >
            <div class="space-y-6">
                <UFormField
                    name="email"
                    label="Email address"
                    required
                >
                    <UInput
                        v-model="state.email"
                        placeholder="you@example.com"
                        autocomplete="email"
                        variant="soft"
                        class="w-full"
                    />
                </UFormField>

                <UFormField
                    name="password"
                    label="Password"
                    required
                >
                    <InputPassword
                        v-model="state.password"
                        placeholder="Enter your password"
                        variant="soft"
                        class="w-full"
                    />
                </UFormField>

                <UButton
                    type="submit"
                    class="w-full justify-center"
                    :loading="loading"
                    trailing
                >
                    Sign in
                </UButton>
            </div>
        </UForm>
    </UCard>
</template>
