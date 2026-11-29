import { useUser } from '@clerk/react'
import { useTranslation } from 'react-i18next'

import { useMyAvatarUrl, useSuspension } from '@/features/current-user'
import { FollowingFeed, RecommendedFeed, useFeedTab } from '@/features/feed'
import { PostComposer } from '@/features/post-composer'
import type { PostAuthor } from '@/features/posts'
import {
  TimelinePostCard,
  usePublishedPosts,
  usePublishPost,
} from '@/features/posts'

export function HomePage() {
  const { t } = useTranslation()
  const { user } = useUser()
  const avatarUrl = useMyAvatarUrl()
  const author = {
    name: user?.fullName?.trim() || user?.username || t('postComposer.author'),
    username: user?.username ?? undefined,
    avatarUrl,
  }

  return <HomeTimeline key={user?.id} author={author} />
}

// The Feed and Following tabs live in the app layout and set the tab in the URL.
function HomeTimeline({ author }: { author: PostAuthor }) {
  const { t } = useTranslation()
  const publishedPosts = usePublishedPosts()
  const { tab } = useFeedTab()
  const { mutateAsync: publishPost } = usePublishPost()
  const { isSuspended } = useSuspension()

  async function handlePublish(body: string) {
    await publishPost(body)
  }

  return (
    <div>
      <h1 className="visually-hidden">{t('home.timeline')}</h1>
      {tab === 'feed' ? (
        <>
          <PostComposer
            authorName={author.name}
            avatarUrl={author.avatarUrl}
            onPost={handlePublish}
            isReadOnly={isSuspended}
          />
          {publishedPosts.map((post) => (
            <TimelinePostCard key={post.id} post={post} />
          ))}
          <RecommendedFeed />
        </>
      ) : (
        <FollowingFeed />
      )}
    </div>
  )
}
