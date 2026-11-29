import type { ReactNode } from 'react'
import { Trans } from 'react-i18next'
import { Link } from 'react-router'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { FieldDescription, FieldError, FieldGroup } from '@/components/ui/field'
import { PRIVACY_PATH, TERMS_PATH } from '@/constants/routes'

export type AuthLayoutProps = {
  title: string
  description?: ReactNode
  error?: string
  children?: ReactNode
}

/** The shadcn card the sign-in and sign-up screens are built on. */
export function AuthLayout({
  title,
  description,
  error,
  children,
}: AuthLayoutProps) {
  return (
    <main className="auth-screen box-border flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-xl" role="heading" aria-level={1}>
              {title}
            </CardTitle>
            {description && <CardDescription>{description}</CardDescription>}
          </CardHeader>
          <CardContent>
            <FieldGroup>
              {error && <FieldError>{error}</FieldError>}
              {children}
            </FieldGroup>
          </CardContent>
        </Card>
        <FieldDescription className="px-6 text-center">
          <Trans
            i18nKey="auth.legal"
            components={{
              terms: <Link to={TERMS_PATH} />,
              privacy: <Link to={PRIVACY_PATH} />,
            }}
          />
        </FieldDescription>
      </div>
    </main>
  )
}
