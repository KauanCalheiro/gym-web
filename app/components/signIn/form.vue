<script lang="ts" setup>
import type { FormSubmitEvent } from '@nuxt/ui';
import { type SignInDTO, SignInSchema } from '~/schemas/sign-in';

const { signIn } = useAuth();

const schema = SignInSchema();
const state = reactive<SignInDTO>(
    schema.parse({})
);

const loading = ref(false);

const onSignIn = async (event: FormSubmitEvent<SignInDTO>) => {
    try {
        loading.value = true;
        await signIn(event.data, { external: false, callbackUrl: '/' });
    } catch (error: any) {
        console.log('Sign-in error:', error);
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
    <UForm
        :schema="schema"
        :state="state"
        @submit="onSignIn"
        class="flex flex-col gap-6"
    >
        <UFormField
            :label="$t('sign-in.label.email')"
            name="email"
        >
            <UInput
                id="email"
                v-model="state.email"
                :placeholder="$t('sign-in.placeholder.email')"
                variant="soft"
                class="w-full"
            />
        </UFormField>

        <UFormField
            :label="$t('sign-in.label.password')"
            name="password"
        >
            <InputPassword
                id="password"
                v-model="state.password"
                :placeholder="$t('sign-in.placeholder.password')"
                variant="soft"
                class="w-full"
            />

            <template #help>
                <ULink
                    to="/"
                    class="w-full flex justify-end"
                >
                <!-- auth/forgot -->
                    {{ $t('sign-in.forgot-password') }}
                </ULink>
            </template>
        </UFormField>

        <div class="flex gap-4 mt-4">
            <UButton
                to="/auth/sign-up"
                color="success"
                class="w-full"
                icon="solar:user-plus-bold"
            >
                {{ $t('sign-in.button.sign-up') }}
            </UButton>
            <UButton
                type="submit"
                color="primary"
                class="w-full flex justify-center"
                icon="solar:round-alt-arrow-right-bold"
                :loading="loading"
            >
                <template v-if="!loading">
                    {{ $t('sign-in.button.sign-in') }}
                </template>
            </UButton>
        </div>
    </UForm>
</template>
