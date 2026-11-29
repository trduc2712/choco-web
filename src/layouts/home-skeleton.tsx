import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { HOME_PATH } from '@/constants/routes'

import { HomeAccount } from './home-account'
import { HomeNav } from './home-nav'

const POSTS = [1, 2, 3, 4, 5, 6]

// The home page while it is built piece by piece: the approved layout, with a
// labelled box wherever content is still to come.
export function HomeSkeleton() {
  const { t } = useTranslation()

  return (
    <div className="home-skeleton">
      <div className="layout">
        <aside className="left">
          <Link to={HOME_PATH} className="logo" aria-label="Choco">
            <span className="max-xl:hidden">Choco</span>
            <span className="xl:hidden">C</span>
          </Link>
          <HomeNav />
          <HomeAccount />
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
