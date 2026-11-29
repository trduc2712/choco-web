import { useAuth, useUser } from '@clerk/react'
import { House } from 'lucide-react'
import { lazy, Suspense } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Link,
  matchPath,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
  useSearchParams,
} from 'react-router'

import { SkipLink } from '@/components/skip-link/skip-link'
import {
  HOME_PATH,
  POST_COMMENT_PARAM,
  POST_DETAIL_PATH,
  POST_DIALOG_PARAM,
  PRIVACY_PATH,
  TERMS_PATH,
} from '@/constants/routes'
import { AccountDropdown } from '@/features/auth/account-dropdown'
import { SuspensionBanner } from '@/features/current-user'
import { FeedTabs } from '@/features/feed'
import {
  isMessagingEnabled,
  MessagesMenu,
  MessagesRealtime,
  MessagingProvider,
} from '@/features/messages'
import {
  NotificationsMenu,
  NotificationsRealtime,
} from '@/features/notifications'
import { UserSearchBox } from '@/features/user-search'
import { cx } from '@/lib/cx'

const MAIN_ID = 'main-content'

// Home is three columns: navigation, timeline, extras. Below 1280px the
// navigation narrows to icons, below 1024px the extras keep only the search
// box above the timeline, and below 768px the navigation moves to the bottom.
const HOME_GRID =
  'home-layout grid min-h-dvh grid-cols-1 content-start justify-center md:grid-cols-[3.5rem_minmax(0,1fr)] lg:grid-cols-[3.5rem_minmax(0,600px)_340px] xl:grid-cols-[325px_minmax(0,600px)_325px]'
const HOME_NAV =
  'box-border flex items-center gap-2 bg-background max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-10 max-md:h-14 max-md:justify-around max-md:border-t max-md:border-border md:sticky md:top-0 md:col-start-1 md:row-span-2 md:row-start-1 md:h-dvh md:flex-col md:p-2 lg:row-span-1 xl:items-start xl:p-3'
const HOME_ASIDE =
  'box-border flex min-w-0 flex-col gap-3 p-3 md:col-start-2 md:row-start-1 lg:sticky lg:top-0 lg:col-start-3 lg:h-dvh lg:overflow-y-auto'
const HOME_MAIN =
  'min-w-0 border-x border-border max-md:pb-14 md:col-start-2 md:row-start-2 lg:row-start-1 lg:min-h-dvh'
const HOME_TABS =
  'sticky top-0 z-[1] border-b border-border bg-background [&_a]:block [&_a]:py-3 [&_li]:flex-1 [&_li]:text-center [&_ul]:m-0 [&_ul]:flex [&_ul]:list-none [&_ul]:p-0'
// A block of the layout whose content is not built yet.
const HOME_SLOT =
  'box-border hidden h-48 shrink-0 items-center justify-center rounded-xl border border-dashed border-border bg-muted text-xs text-muted-foreground lg:flex'
const PostDetailDialog = lazy(() =>
  import('@/features/post-detail').then(({ PostDetailDialog }) => ({
    default: PostDetailDialog,
  })),
)

function InPagePostDialog() {
  const { state, pathname } = useLocation()
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const postId = params.get(POST_DIALOG_PARAM)

  if (!postId || matchPath(POST_DETAIL_PATH, pathname)) return null

  function close() {
    if (state?.openedPostDialog === true) {
      void navigate(-1)
    } else {
      setParams(
        (current) => {
          const next = new URLSearchParams(current)
          next.delete(POST_DIALOG_PARAM)
          next.delete(POST_COMMENT_PARAM)
          return next
        },
        { replace: true, preventScrollReset: true },
      )
    }
  }

  return (
    <Suspense fallback={null}>
      <PostDetailDialog key={postId} postId={postId} onClose={close} />
    </Suspense>
  )
}

export function AppLayout() {
  const { t } = useTranslation()
  const { isLoaded, isSignedIn } = useAuth()
  const { user } = useUser()
  const { pathname } = useLocation()
  const isHome = pathname === HOME_PATH

  // A signed-out visitor at home is on the way to sign in, so the app header
  // is not drawn around the redirect.
  if (isHome && isLoaded && !isSignedIn) return <Outlet />

  return (
    <MessagingProvider>
      <SkipLink targetId={MAIN_ID} />
      <NotificationsRealtime />
      {isMessagingEnabled ? <MessagesRealtime /> : null}
      <SuspensionBanner />
      <div className={cx(isHome && HOME_GRID)}>
        <header className={cx(isHome && HOME_NAV)}>
          <NavLink to={HOME_PATH} end>
            {isHome ? (
              <>
                <House aria-hidden="true" className="size-5 xl:hidden" />
                <span className="max-xl:sr-only">{t('layout.home')}</span>
              </>
            ) : (
              t('layout.home')
            )}
          </NavLink>
          {user && !isHome && <UserSearchBox />}
          {user && (
            <>
              {isMessagingEnabled && <MessagesMenu />}
              <NotificationsMenu />
              <div className={cx(isHome && 'md:mt-auto')}>
                <AccountDropdown />
              </div>
            </>
          )}
        </header>
        {isHome && (
          <aside className={HOME_ASIDE}>
            {user && <UserSearchBox />}
            <div className={HOME_SLOT}>{t('layout.suggestions')}</div>
            {isMessagingEnabled && (
              <div className={HOME_SLOT}>{t('layout.recentMessages')}</div>
            )}
            <p className="m-0 hidden gap-3 text-xs lg:flex">
              <Link to={TERMS_PATH}>{t('layout.terms')}</Link>
              <Link to={PRIVACY_PATH}>{t('layout.privacy')}</Link>
            </p>
          </aside>
        )}
        <main id={MAIN_ID} className={cx(isHome && HOME_MAIN)}>
          {isHome && <FeedTabs className={HOME_TABS} />}
          <Outlet />
        </main>
      </div>
      {user ? <InPagePostDialog /> : null}
    </MessagingProvider>
  )
}
