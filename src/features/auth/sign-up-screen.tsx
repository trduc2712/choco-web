import { useSignUp } from '@clerk/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Link as RouterLink } from 'react-router'
import { z } from 'zod'

import { Button } from '@/components/ui/button'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { SIGN_IN_PATH, SSO_CALLBACK_PATH } from '@/constants/routes'

import { AuthLayout } from './auth-layout'
import { ClerkCaptcha } from './clerk-captcha'
import { applyClerkError } from './clerk-errors'
import { withRedirect } from './redirect'
import { useContinueSignUp } from './use-continue-sign-up'
import { useRedirectPath } from './use-redirect-path'
import { useSsoRedirectState } from './use-sso-redirect-state'

type Values = {
  email: string
  username: string
  password: string
  confirmPassword: string
}

const MIN_PASSWORD_LENGTH = 8

export function SignUpScreen() {
  const { t } = useTranslation()
  const { signUp } = useSignUp()
  const continueSignUp = useContinueSignUp()
  const redirectPath = useRedirectPath()
  const [error, setError] = useState<string>()
  const [isRedirecting, setIsRedirecting] = useSsoRedirectState()
  const schema = useMemo(
    () =>
      z
        .object({
          email: z
            .string()
            .trim()
            .pipe(z.email(t('auth.validation.email'))),
          username: z.string().trim().min(1, t('auth.errors.required')),
          password: z
            .string()
            .min(MIN_PASSWORD_LENGTH, t('auth.signUp.passwordHint')),
          confirmPassword: z.string().min(1, t('auth.errors.required')),
        })
        .refine((values) => values.password === values.confirmPassword, {
          path: ['confirmPassword'],
          message: t('auth.validation.passwordMismatch'),
        }),
    [t],
  )
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: '',
      username: '',
      password: '',
      confirmPassword: '',
    },
  })

  const { errors, isSubmitting } = form.formState

  function showError(clerkError: unknown) {
    setError(
      applyClerkError({
        error: clerkError,
        setError: form.setError,
        fields: {
          email_address: 'email',
          username: 'username',
          password: 'password',
        },
        t,
      }),
    )
  }

  async function submit({ email, username, password }: Values) {
    setError(undefined)
    const { error: passwordError } = await signUp.password({
      emailAddress: email,
      username,
      password,
    })

    if (passwordError) {
      showError(passwordError)
      return
    }

    const result = await continueSignUp()

    if (result.error) {
      showError(result.error)
    } else if (result.message) {
      setError(result.message)
    }
  }

  async function continueWithGoogle() {
    setError(undefined)
    setIsRedirecting(true)
    const { error: ssoError } = await signUp.sso({
      strategy: 'oauth_google',
      redirectUrl: redirectPath,
      redirectCallbackUrl: withRedirect(SSO_CALLBACK_PATH, redirectPath),
    })

    if (ssoError) {
      setIsRedirecting(false)
      showError(ssoError)
    }
  }

  return (
    <AuthLayout
      title={t('auth.signUp.title')}
      description={t('auth.signUp.description')}
      error={error}
    >
      <form noValidate onSubmit={form.handleSubmit(submit)}>
        <FieldGroup>
          <Field>
            <Button
              type="button"
              variant="outline"
              disabled={isSubmitting || isRedirecting}
              aria-busy={isRedirecting || undefined}
              onClick={() => void continueWithGoogle()}
            >
              {t('auth.signUp.google')}
            </Button>
          </Field>
          <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
            {t('auth.separator')}
          </FieldSeparator>
          <Field>
            <FieldLabel htmlFor="username">
              {t('auth.fields.username')}
            </FieldLabel>
            <Input
              id="username"
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              required
              {...form.register('username')}
              aria-invalid={!!errors.username}
              aria-describedby={errors.username ? 'username-error' : undefined}
            />
            {errors.username && (
              <FieldError id="username-error">
                {errors.username.message}
              </FieldError>
            )}
          </Field>
          <Field>
            <FieldLabel htmlFor="email">{t('auth.fields.email')}</FieldLabel>
            <Input
              id="email"
              type="email"
              placeholder={t('auth.placeholders.email')}
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              required
              {...form.register('email')}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && (
              <FieldError id="email-error">{errors.email.message}</FieldError>
            )}
          </Field>
          <Field>
            <Field className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel htmlFor="password">
                  {t('auth.fields.password')}
                </FieldLabel>
                <Input
                  id="password"
                  type="password"
                  placeholder={t('auth.placeholders.newPassword')}
                  autoComplete="new-password"
                  required
                  {...form.register('password')}
                  aria-invalid={!!errors.password}
                  aria-describedby={
                    errors.password ? 'password-error' : 'password-hint'
                  }
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="confirm-password">
                  {t('auth.fields.confirmPassword')}
                </FieldLabel>
                <Input
                  id="confirm-password"
                  type="password"
                  placeholder={t('auth.placeholders.confirmPassword')}
                  autoComplete="new-password"
                  required
                  {...form.register('confirmPassword')}
                  aria-invalid={!!errors.confirmPassword}
                  aria-describedby={
                    errors.confirmPassword
                      ? 'confirm-password-error'
                      : undefined
                  }
                />
              </Field>
            </Field>
            {errors.password ? (
              <FieldError id="password-error">
                {errors.password.message}
              </FieldError>
            ) : (
              <FieldDescription id="password-hint">
                {t('auth.signUp.passwordHint')}
              </FieldDescription>
            )}
            {errors.confirmPassword && (
              <FieldError id="confirm-password-error">
                {errors.confirmPassword.message}
              </FieldError>
            )}
          </Field>
          <ClerkCaptcha />
          <Field>
            <Button
              type="submit"
              disabled={isSubmitting || isRedirecting}
              aria-busy={isSubmitting || undefined}
            >
              {t('auth.signUp.submit')}
            </Button>
            <FieldDescription className="text-center">
              {t('auth.signUp.hasAccount')}{' '}
              <RouterLink to={withRedirect(SIGN_IN_PATH, redirectPath)}>
                {t('auth.signUp.signIn')}
              </RouterLink>
            </FieldDescription>
          </Field>
        </FieldGroup>
      </form>
    </AuthLayout>
  )
}
