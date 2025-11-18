import { useI18n } from '#imports'
import { email, z } from 'zod'

export const SignInSchema = () => {
  const { t } = useI18n()

  return z.object({
    email: z.email({ message: t('validation.email.invalid') }).min(1, { message: t('validation.email.required') }).default(''),
    password: z.string().min(1, { message: t('validation.password.required') }).default('')
  })
}

export type SignInDTO = z.infer<ReturnType<typeof SignInSchema>>
