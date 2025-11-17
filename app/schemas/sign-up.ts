import { useI18n } from '#imports'
import { email, z } from 'zod'
import { SignInSchema } from './sign-in'

export const SignUpSchema = () => {
    const { t } = useI18n()

    return SignInSchema().extend({
        email: email({ message: t('validation.email.invalid') })
            .min(1, { message: t('validation.email.required') })
            .default(''),
        confirmPassword: z.string().min(1, { message: t('validation.confirm-password.required') }).default('')
    }).refine((data: any) => data.password === data.confirmPassword, {
        message: t('validation.confirm-password.mismatch'),
    })
}

export type SignUpDTO = z.infer<ReturnType<typeof SignUpSchema>>
