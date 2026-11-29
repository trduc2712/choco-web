import { useTranslation } from 'react-i18next'

const POSTS = [1, 2, 3, 4, 5, 6]

// The home page while only its layout is decided: a copy of the approved
// mockup, with a labelled box wherever content will go.
export function HomeSkeleton() {
  const { t } = useTranslation()

  return (
    <div className="home-skeleton">
      <div className="layout">
        <aside className="left">
          <div className="slot">{t('homeSkeleton.logo')}</div>
          <div className="slot grow">
            <span className="wide-only">{t('homeSkeleton.navigation')}</span>
          </div>
          <div className="slot">
            {t('homeSkeleton.accountShort')}
            <span className="wide-only">
              &nbsp;· {t('homeSkeleton.account')}
            </span>
          </div>
        </aside>

        <main className="center">
          <h1 className="visually-hidden">{t('home.timeline')}</h1>
          <div className="tabs row">
            <div className="slot">{t('homeSkeleton.tabs')}</div>
          </div>
          <div className="row">
            <div className="slot">{t('homeSkeleton.composer')}</div>
          </div>
          {POSTS.map((post) => (
            <div key={post} className="row">
              <div className="slot post">{t('homeSkeleton.post')}</div>
            </div>
          ))}
        </main>

        <aside className="right">
          <div className="slot">{t('homeSkeleton.search')}</div>
          <div className="slot block">{t('homeSkeleton.suggestions')}</div>
          <div className="slot block">{t('homeSkeleton.recentMessages')}</div>
          <div className="slot">{t('homeSkeleton.footer')}</div>
        </aside>
      </div>

      <nav className="bottom-nav">
        <div className="slot full">{t('homeSkeleton.bottomNav')}</div>
      </nav>
    </div>
  )
}
