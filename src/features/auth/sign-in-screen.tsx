import { useSignIn } from '@clerk/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Link as RouterLink } from 'react-router'
import { useNavigate } from 'react-router'
import { z } from 'zod'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  RESET_PASSWORD_PATH,
  SIGN_IN_VERIFY_PATH,
  SIGN_UP_PATH,
  SSO_CALLBACK_PATH,
} from '@/constants/routes'

import { applyClerkError } from './clerk-errors'
import { withRedirect } from './redirect'
import { getSignInNextStep } from './sign-in-next-step'
import { useFinishAuth } from './use-finish-auth'
import { useRedirectPath } from './use-redirect-path'
import { useSsoRedirectState } from './use-sso-redirect-state'

type Values = { identifier: string; password: string }

export function SignInScreen() {
  const { t } = useTranslation()
  const { signIn } = useSignIn()
  const navigate = useNavigate()
  const finishAuth = useFinishAuth()
  const redirectPath = useRedirectPath()
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string>()
  const [isRedirecting, setIsRedirecting] = useSsoRedirectState()
  const schema = useMemo(
    () =>
      z.object({
        identifier: z.string().trim().min(1, t('auth.errors.required')),
        password: z.string().min(1, t('auth.errors.required')),
      }),
    [t],
  )
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { identifier: '', password: '' },
  })

  const { errors, isSubmitting } = form.formState

  function showError(clerkError: unknown) {
    setError(
      applyClerkError({
        error: clerkError,
        setError: form.setError,
        fields: { identifier: 'identifier', password: 'password' },
        t,
      }),
    )
  }

  async function submit({ identifier, password }: Values) {
    setError(undefined)
    const { error: passwordError } = await signIn.password({
      identifier,
      password,
    })

    if (passwordError) {
      showError(passwordError)
      return
    }

    const next = await getSignInNextStep(signIn)

    if (next.error) {
      showError(next.error)
    } else if (next.step === 'complete') {
      const { error: finalizeError } = await signIn.finalize({
        navigate: finishAuth,
      })

      if (finalizeError) {
        showError(finalizeError)
      }
    } else if (next.step === 'verify-device') {
      void navigate(withRedirect(SIGN_IN_VERIFY_PATH, redirectPath))
    } else {
      setError(t('auth.errors.secondFactorUnsupported'))
    }
  }

  async function continueWithGoogle() {
    setError(undefined)
    setIsRedirecting(true)
    const { error: ssoError } = await signIn.sso({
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
    <main className="box-border flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle role="heading" aria-level={1}>
            {t('auth.signIn.title')}
          </CardTitle>
          <CardDescription>{t('auth.signIn.description')}</CardDescription>
        </CardHeader>
        <CardContent>
          <form noValidate onSubmit={form.handleSubmit(submit)}>
            <FieldGroup>
              {error && <FieldError>{error}</FieldError>}
              <Field>
                <FieldLabel htmlFor="email">
                  {t('auth.fields.email')}
                </FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  autoComplete="username"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  {...form.register('identifier')}
                  aria-invalid={!!errors.identifier}
                  aria-describedby={
                    errors.identifier ? 'email-error' : undefined
                  }
                />
                {errors.identifier && (
                  <FieldError id="email-error">
                    {errors.identifier.message}
                  </FieldError>
                )}
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">
                    {t('auth.fields.password')}
                  </FieldLabel>
                  <RouterLink
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                    to={withRedirect(RESET_PASSWORD_PATH, redirectPath)}
                  >
                    {t('auth.signIn.forgotPassword')}
                  </RouterLink>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    className="pr-10"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    {...form.register('password')}
                    aria-invalid={!!errors.password}
                    aria-describedby={
                      errors.password ? 'password-error' : undefined
                    }
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    className="absolute right-1 top-1/2 -translate-y-1/2"
                    aria-label={t(
                      showPassword
                        ? 'passwordInput.hide'
                        : 'passwordInput.show',
                    )}
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((value) => !value)}
                  >
                    {showPassword ? (
                      <EyeOff aria-hidden />
                    ) : (
                      <Eye aria-hidden />
                    )}
                  </Button>
                </div>
                {errors.password && (
                  <FieldError id="password-error">
                    {errors.password.message}
                  </FieldError>
                )}
              </Field>
              <Field>
                <Button
                  type="submit"
                  disabled={isSubmitting || isRedirecting}
                  aria-busy={isSubmitting || undefined}
                >
                  {t('auth.signIn.submit')}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled={isSubmitting || isRedirecting}
                  aria-busy={isRedirecting || undefined}
                  onClick={() => void continueWithGoogle()}
                >
                  {t('auth.signIn.google')}
                </Button>
                <FieldDescription className="text-center">
                  {t('auth.signIn.noAccount')}{' '}
                  <RouterLink to={withRedirect(SIGN_UP_PATH, redirectPath)}>
                    {t('auth.signIn.signUp')}
                  </RouterLink>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </main>
  )
}
