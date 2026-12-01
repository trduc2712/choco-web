import { useUser } from '@clerk/react'

import { useSuspension } from '@/features/current-user'
import { InlinePostComposer } from '@/features/post-composer'
import { usePublishPost } from '@/features/posts'

// The feed's composer, signed in as the current user.
export function HomeComposer() {
  const { user } = useUser()
  const { isSuspended } = useSuspension()
  const { mutateAsync: publishPost } = usePublishPost()

  if (!user) return null

  return (
    <InlinePostComposer
      key={user.id}
      isReadOnly={isSuspended}
      onPost={publishPost}
    />
  )
}
