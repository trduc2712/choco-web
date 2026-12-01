import { useUser } from '@clerk/react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { HOME_PATH } from '@/constants/routes'
import { UserSearchBox } from '@/features/user-search'

import { HomeAccount } from './home-account'
import { HomeComposer } from './home-composer'
import { HomeFeedTabs } from './home-feed-tabs'
import { HomeFooter } from './home-footer'
import { HomeNav } from './home-nav'

const POSTS = [1, 2, 3, 4, 5, 6]

// The home page while it is built piece by piece: the approved layout, with a
// labelled box wherever content is still to come.
export function HomeSkeleton() {
  const { t } = useTranslation()
  const { user } = useUser()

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
          <HomeFeedTabs>
            {(tab) => (
              <>
                {tab === 'feed' ? <HomeComposer /> : null}
                {POSTS.map((post) => (
                  <div key={post} className="row">
                    <div className="slot post">{t('homeSkeleton.post')}</div>
                  </div>
                ))}
              </>
            )}
          </HomeFeedTabs>
        </main>

        <aside className="right">
          {user ? <UserSearchBox /> : null}
          <div className="slot block">{t('homeSkeleton.suggestions')}</div>
          <div className="slot block">{t('homeSkeleton.recentMessages')}</div>
          <HomeFooter />
        </aside>
      </div>
    </div>
  )
}
