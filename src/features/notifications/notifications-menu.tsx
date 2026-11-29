import type { MouseEvent, ReactElement } from 'react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Popover } from '@/components/popover/popover'
import { Tabs } from '@/components/tabs/tabs'
import { Tooltip } from '@/components/tooltip/tooltip'
import { useSuspension } from '@/features/current-user'

import { useUnreadCount } from './notifications-api'
import { NotificationsBell } from './notifications-bell'
import { NotificationsContent } from './notifications-content'
import { useMarkAllNotificationsRead } from './use-mark-notifications-read'

// How many notifications the dropdown shows before "See all".
const PREVIEW_COUNT = 5

// The header bell. It opens the latest notifications in a dropdown, and the
// full page stays one link away.
export function NotificationsMenu({
  renderTrigger,
}: {
  // Replaces the bell, e.g. with a navigation row.
  renderTrigger?: (unread: number) => ReactElement
}) {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  // The dropdown starts as a short preview; "See all" turns it into the full,
  // scrolling list.
  const [isExpanded, setIsExpanded] = useState(false)
  const unread = useUnreadCount().data ?? 0
  const markAll = useMarkAllNotificationsRead()
  const { isSuspended } = useSuspension()

  // Following a notification leaves the dropdown.
  function closeOnNavigate(event: MouseEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest('a')) setIsOpen(false)
  }

  return (
    <Popover
      isOpen={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open)
        if (!open) setIsExpanded(false)
      }}
      label={t('notifications.title')}
      placement="bottom-end"
      trigger={renderTrigger?.(unread) ?? <NotificationsBell unread={unread} />}
    >
      {/* Clicks only bubble up from links; keyboard follows via the link's own click. */}
      <div onClick={closeOnNavigate}>
        <div>
          <h2>{t('notifications.title')}</h2>
          <Tooltip content={t('notifications.markAllRead')}>
            <button
              type="button"
              aria-label={t('notifications.markAllRead')}
              disabled={unread === 0 || isSuspended}
              onClick={() => markAll.mutate()}
            >
              {t('notifications.markAllRead')}
            </button>
          </Tooltip>
        </div>
        <Tabs
          label={t('notifications.filter')}
          items={[
            {
              id: 'all',
              label: t('notifications.all'),
              content: (
                <NotificationsContent
                  unreadOnly={false}
                  limit={isExpanded ? undefined : PREVIEW_COUNT}
                />
              ),
            },
            {
              id: 'unread',
              label: t('notifications.unreadTab'),
              content: (
                <NotificationsContent
                  unreadOnly
                  limit={isExpanded ? undefined : PREVIEW_COUNT}
                />
              ),
            },
          ]}
        />
        {isExpanded ? null : (
          <div>
            <button type="button" onClick={() => setIsExpanded(true)}>
              {t('notifications.seeAll')}
            </button>
          </div>
        )}
      </div>
    </Popover>
  )
}
