import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useFeedTab } from '@/features/feed'

type FeedTab = ReturnType<typeof useFeedTab>['tab']

// The tabs run edge to edge, so they hover square, and the line variant's own
// transparent fill is overridden. The underline is a short rounded bar, centred
// on the row's bottom border; ! wins over the tab's own underline sizes.
const TRIGGER = [
  'cursor-pointer rounded-none hover:bg-muted!',
  'group-data-horizontal/tabs:after:-bottom-px group-data-horizontal/tabs:after:h-1! group-data-horizontal/tabs:after:w-14 group-data-horizontal/tabs:after:rounded-full',
  'group-data-horizontal/tabs:after:right-auto! group-data-horizontal/tabs:after:left-1/2! group-data-horizontal/tabs:after:-translate-x-1/2',
].join(' ')

// The Feed and Following tabs over the timeline. The choice stays in the URL,
// and `children` gets the selected tab to render its panel.
export function HomeFeedTabs({
  children,
}: {
  children: (tab: FeedTab) => ReactNode
}) {
  const { t } = useTranslation()
  const { tab, setTab } = useFeedTab()

  return (
    <Tabs
      value={tab}
      onValueChange={(next: FeedTab) => setTab(next)}
      className="gap-0"
    >
      <div className="tabs border-b border-border">
        <TabsList
          variant="line"
          aria-label={t('home.timeline')}
          // No padding or gap, so each underline spans its half of the column.
          className="w-full gap-0 p-0 group-data-horizontal/tabs:h-11"
        >
          <TabsTrigger value="feed" className={TRIGGER}>
            {t('home.feed')}
          </TabsTrigger>
          <TabsTrigger value="following" className={TRIGGER}>
            {t('home.following')}
          </TabsTrigger>
        </TabsList>
      </div>
      <TabsContent value={tab}>{children(tab)}</TabsContent>
    </Tabs>
  )
}
