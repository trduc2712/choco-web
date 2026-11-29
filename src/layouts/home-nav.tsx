import { useUser } from '@clerk/react'
import { Bell, MessageCircle, Newspaper, User } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { HOME_PATH, MESSAGES_PATH, userProfilePath } from '@/constants/routes'
import {
  isMessagingEnabled,
  useUnreadConversationCount,
} from '@/features/messages'
import { NotificationsMenu } from '@/features/notifications'
import { cx } from '@/lib/cx'
import { cn } from '@/lib/utils'

// The rows are full width with their label, and square icons below 1280px.
const ITEM =
  'relative w-full justify-start gap-3 px-2 text-sm font-normal no-underline! max-xl:size-10 max-xl:justify-center max-xl:px-0'

function itemClass(isCurrent = false) {
  return cn(
    buttonVariants({ variant: 'ghost', size: 'lg' }),
    ITEM,
    'text-foreground',
    isCurrent && 'bg-muted font-bold',
  )
}

function ItemContent({
  icon,
  label,
  unread = 0,
}: {
  icon: ReactNode
  label: string
  unread?: number
}) {
  const { t } = useTranslation()

  return (
    <>
      {icon}
      <span className="max-xl:hidden">{label}</span>
      {unread > 0 ? (
        <Badge
          aria-hidden="true"
          className="ml-auto max-xl:absolute max-xl:top-0 max-xl:right-0 max-xl:h-4 max-xl:px-1 max-xl:text-[10px]"
        >
          {unread > 99 ? t('badge.overflow', { max: 99 }) : unread}
        </Badge>
      ) : null}
    </>
  )
}

// The notifications have no page of their own, so this row opens their
// dropdown; its aria and click props pass through to the button.
function NotificationsItem({
  unread,
  ...props
}: ComponentProps<typeof Button> & { unread: number }) {
  const { t } = useTranslation()

  return (
    <Button
      variant="ghost"
      size="lg"
      // Without preflight a button keeps the browser's grey fill and font.
      className={cx(ITEM, 'cursor-pointer bg-transparent font-sans')}
      aria-label={
        unread > 0
          ? t('notifications.linkUnread', { count: unread })
          : t('notifications.title')
      }
      {...props}
    >
      <ItemContent
        icon={<Bell aria-hidden="true" />}
        label={t('notifications.title')}
        unread={unread}
      />
    </Button>
  )
}

function MessagesItem() {
  const { t } = useTranslation()
  const unread = useUnreadConversationCount()

  return (
    <Link
      data-slot="button"
      to={MESSAGES_PATH}
      className={itemClass()}
      aria-label={
        unread > 0
          ? t('messages.navUnread', { count: unread })
          : t('messages.title')
      }
    >
      <ItemContent
        icon={<MessageCircle aria-hidden="true" />}
        label={t('messages.title')}
        unread={unread}
      />
    </Link>
  )
}

export function HomeNav() {
  const { t } = useTranslation()
  const { user } = useUser()

  return (
    <nav
      aria-label={t('layout.primaryNav')}
      className="flex flex-1 flex-col gap-0.5 max-xl:items-center max-md:flex-row max-md:justify-around"
    >
      <Link
        data-slot="button"
        to={HOME_PATH}
        aria-current="page"
        className={itemClass(true)}
      >
        <ItemContent
          icon={<Newspaper aria-hidden="true" />}
          label={t('layout.home')}
        />
      </Link>
      {user ? (
        <>
          {isMessagingEnabled ? <MessagesItem /> : null}
          <NotificationsMenu
            renderTrigger={(unread) => <NotificationsItem unread={unread} />}
          />
          {user.username ? (
            <Link
              data-slot="button"
              to={userProfilePath(user.username)}
              className={itemClass()}
            >
              <ItemContent
                icon={<User aria-hidden="true" />}
                label={t('home.profile')}
              />
            </Link>
          ) : null}
        </>
      ) : null}
    </nav>
  )
}
