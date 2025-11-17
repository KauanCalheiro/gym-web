import { useI18n } from '#imports'
import { z } from 'zod'

export const SignInSchema = () => {
  const { t } = useI18n()

  return z.object({
    login: z.string().min(1, { message: t('validation.login.required') }).default(''),
    password: z.string().min(1, { message: t('validation.password.required') }).default('')
  })
}

export type SignInDTO = z.infer<ReturnType<typeof SignInSchema>>
