import { Fragment, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { PRIVACY_PATH, TERMS_PATH } from '@/constants/routes'
import { useSuspension } from '@/features/current-user'
import { FeedbackDialog } from '@/features/feedback'

// Faint small text, underlined on hover and otherwise unchanged. The feedback
// item is a button that looks the same, so its browser fill, border and font
// are reset.
const ITEM =
  'cursor-pointer border-0 bg-transparent p-0 font-sans text-[11px] text-muted-foreground/70 no-underline hover:underline underline-offset-4 disabled:cursor-not-allowed disabled:opacity-50'

// The links under the right column: legal pages, feedback and the copyright,
// one line with dots between them.
export function HomeFooter() {
  const { t } = useTranslation()
  const { isSuspended } = useSuspension()
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false)

  const items = [
    <Link key="terms" to={TERMS_PATH} className={ITEM}>
      {t('homeFooter.terms')}
    </Link>,
    <Link key="privacy" to={PRIVACY_PATH} className={ITEM}>
      {t('homeFooter.privacy')}
    </Link>,
    // The privacy policy's section on cookies and browser storage.
    <Link key="cookies" to={`${PRIVACY_PATH}#storage`} className={ITEM}>
      {t('homeFooter.cookies')}
    </Link>,
    <button
      key="feedback"
      type="button"
      className={ITEM}
      disabled={isSuspended}
      onClick={() => setIsFeedbackOpen(true)}
    >
      {t('feedback.menuItem')}
    </button>,
    <span key="copyright">
      {t('homeFooter.copyright', { year: new Date().getFullYear() })}
    </span>,
  ]

  return (
    <footer className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 px-1 text-[11px] text-muted-foreground/70">
      {items.map((item, index) => (
        <Fragment key={item.key}>
          {index > 0 ? <span aria-hidden="true">·</span> : null}
          {item}
        </Fragment>
      ))}
      <FeedbackDialog
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
      />
    </footer>
  )
}
