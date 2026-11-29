import { onlineManager } from '@tanstack/react-query'
import { useLayoutEffect, useSyncExternalStore } from 'react'
import { useTranslation } from 'react-i18next'
import { Outlet, ScrollRestoration } from 'react-router'

import { useResolvedTheme } from '@/features/theme'

import { PageNavigation } from './page-navigation'

const subscribeToNetwork = onlineManager.subscribe.bind(onlineManager)
const isOnline = onlineManager.isOnline.bind(onlineManager)

export function RootLayout() {
  const { t } = useTranslation()
  const online = useSyncExternalStore(subscribeToNetwork, isOnline)
  const theme = useResolvedTheme()

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <>
      {!online && <div role="alert">{t('common.offline')}</div>}
      <PageNavigation />
      <Outlet />
      <ScrollRestoration />
    </>
  )
}
