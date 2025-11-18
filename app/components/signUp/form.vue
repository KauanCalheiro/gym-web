w<script lang="ts" setup>
import type { FormSubmitEvent } from '@nuxt/ui';
import { SignUpSchema, type SignUpDTO } from '~/schemas/sign-up';

const { signUp } = useAuth();

const schema = SignUpSchema();
const state = reactive<SignUpDTO>(
    schema.parse({})
);

const loading = ref(false);

const onSignIn = async (event: FormSubmitEvent<SignUpDTO>) => {
    navigateTo('/');

    // try {
    //     loading.value = true;
    //     await signUp(event.data, { redirectTo: '/' });
    // } catch (error: any) {
    //     const errorMessage = error?.data?.error;
    //     useToaster().error({
    //         description: errorMessage,
    //     });
    // } finally {
    //     loading.value = false;
    // }
}
</script>

<template>
    <UForm
        :schema="schema"
        :state="state"
        @submit="onSignIn"
        class="flex flex-col gap-6"
    >

        <div class="flex gap-1 items-center">
            <ButtonReturn />
            <Text variant="title">
                {{ $t('sign-up.title') }}
            </Text>
        </div>

        <UFormField
            :label="$t('sign-up.label.login')"
            name="login"
        >
            <UInput
                id="login"
                v-model="state.login"
                :placeholder="$t('sign-up.placeholder.login')"
                variant="soft"
                class="w-full"
            />
        </UFormField>

        <UFormField
            :label="$t('sign-up.label.email')"
            name="email"
        >
            <UInput
                id="email"
                v-model="state.email"
                :placeholder="$t('sign-up.placeholder.email')"
                variant="soft"
                class="w-full"
            />
        </UFormField>

        <UFormField
            :label="$t('sign-up.label.password')"
            name="password"
        >
            <InputPassword
                id="password"
                v-model="state.password"
                :placeholder="$t('sign-up.placeholder.password')"
                variant="soft"
                class="w-full"
            />
        </UFormField>

        <UFormField
            :label="$t('sign-up.label.confirm-password')"
            name="confirmPassword"
        >
            <InputPassword
                id="confirmPassword"
                v-model="state.confirmPassword"
                :placeholder="$t('sign-up.placeholder.confirm-password')"
                variant="soft"
                class="w-full"
            />
        </UFormField>

        <div class="flex gap-4 mt-4">
            <div class="w-full" />
            <UButton
                type="submit"
                color="primary"
                class="w-full flex justify-center"
                icon="solar:round-alt-arrow-right-bold"
                :loading="loading"
            >
                <template v-if="!loading">
                    {{ $t('sign-up.button.sign-up') }}
                </template>
            </UButton>
        </div>
    </UForm>
</template>
