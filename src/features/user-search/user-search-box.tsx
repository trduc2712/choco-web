import { Search, UserSearch, X } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'

import { Highlight } from '@/components/highlight/highlight'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '@/components/ui/combobox'
import { InputGroupAddon, InputGroupButton } from '@/components/ui/input-group'
import { Skeleton } from '@/components/ui/skeleton'
import { userProfilePath } from '@/constants/routes'
import { useInfiniteScroll } from '@/hooks/use-infinite-scroll'
import { getAvatarUrl } from '@/lib/avatar-url'

import { useDebouncedQuery } from './use-debounced-query'
import type { UserSearchItem } from './user-search-api'
import { isValidSearchQuery, useUserSearch } from './user-search-api'

function displayName(user: UserSearchItem) {
  return user.displayName.trim() || user.username
}

// A suggestion row laid out like the account button: avatar, then the name
// over the username. The typed words are marked: underlined in the bold name,
// bold in the username. The space keeps the two apart in the option's
// accessible name.
function UserOption({ user, query }: { user: UserSearchItem; query: string }) {
  const name = displayName(user)
  const initials = name
    .split(/\s+/)
    // Words that start with a letter, so an emoji does not stand in.
    .filter((word) => /^\p{L}/u.test(word))
    .slice(-2)
    // Array.from keeps an emoji or other astral character whole.
    .map((word) => Array.from(word)[0])
    .join('')
    .toUpperCase()

  return (
    <>
      <Avatar aria-hidden="true">
        <AvatarImage src={getAvatarUrl(user.avatarUrl)} alt="" />
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
      <span className="flex min-w-0 flex-1 flex-col [&_mark]:bg-transparent [&_mark]:text-foreground">
        <bdi className="truncate text-sm font-bold [&_mark]:underline [&_mark]:underline-offset-2">
          <Highlight text={name} query={query} />
        </bdi>{' '}
        <bdi className="truncate text-xs font-normal text-muted-foreground [&_mark]:font-bold">
          @<Highlight text={user.username} query={query} />
        </bdi>
      </span>
    </>
  )
}

// Rows shaped like suggestions while the search runs.
function OptionSkeletons() {
  return (
    <div aria-hidden="true" className="flex flex-col p-1">
      {['w-28', 'w-36', 'w-24'].map((width) => (
        <div key={width} className="flex items-center gap-2 px-2 py-1.5">
          <Skeleton className="size-8 shrink-0 rounded-full" />
          <div className="flex flex-col gap-1.5">
            <Skeleton className={`h-3 ${width}`} />
            <Skeleton className="h-2.5 w-20" />
          </div>
        </div>
      ))}
    </div>
  )
}

// A line of muted text in the panel, such as the hint or an error.
const NOTE = 'm-0 px-2 py-1.5 text-sm text-muted-foreground'

// The people search: shadcn's Combobox over the search API. Picking a person
// opens their profile; the list pages in as it scrolls.
export function UserSearchBox() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [value, setValue] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  // The panel lines up with the whole box, icon and buttons included.
  const anchorRef = useRef<HTMLDivElement>(null)
  const q = value.trim()
  const isValid = isValidSearchQuery(q)
  const isInvalid = q !== '' && !isValid
  const showSuggestions = isOpen && isValid
  const { isDebouncing, resetDebounce } = useDebouncedQuery(q, showSuggestions)
  const suggestions = useUserSearch(isDebouncing ? '' : q, showSuggestions)
  const matches =
    showSuggestions && !isDebouncing
      ? (suggestions.data?.pages.flatMap((page) => page.items) ?? [])
      : []
  const { fetchNextPage } = suggestions
  const loadMore = useCallback(
    () => void fetchNextPage({ cancelRefetch: false }),
    [fetchNextPage],
  )
  const { sentinelRef, isAutomatic } = useInfiniteScroll({
    hasNextPage: suggestions.hasNextPage,
    isFetching: suggestions.isFetching,
    isPaused: suggestions.isFetchNextPageError,
    onLoadMore: loadMore,
  })

  function openProfile(username: string, skipHeadingFocus: boolean) {
    setIsOpen(false)
    setValue('')
    void navigate(userProfilePath(username), { state: { skipHeadingFocus } })
  }

  const isLoading = isDebouncing || suggestions.isPending
  const isEmpty = !isLoading && !suggestions.isError && matches.length === 0
  const emptyHint = t('userSearch.noSuggestionsHint')
  const message = isLoading
    ? t('userSearch.loadingSuggestions')
    : suggestions.isError
      ? t('userSearch.suggestionsError')
      : t('userSearch.noSuggestions')
  const announcement = matches.length
    ? t('userSearch.suggestionsAvailable')
    : isEmpty
      ? `${message} ${emptyHint}`
      : message

  return (
    <form
      role="search"
      aria-label={t('userSearch.label')}
      onSubmit={(event) => {
        event.preventDefault()
        // The results already show in the panel; Enter just skips the wait.
        if (isValid) resetDebounce()
      }}
    >
      <Combobox<UserSearchItem>
        items={matches}
        // The API already matched the query.
        filter={null}
        itemToStringLabel={displayName}
        value={null}
        inputValue={value}
        onInputValueChange={(next, details) => {
          // Combobox empties the input when the panel closes without a pick
          // ('input-clear') and fills in the picked name ('item-press'). The
          // box keeps what was typed instead; the clear button empties it.
          if (
            details.reason !== 'item-press' &&
            details.reason !== 'input-clear'
          )
            setValue(next)
        }}
        // An empty box shows no panel; it opens on the first letter.
        open={isOpen && q !== ''}
        onOpenChange={setIsOpen}
        onValueChange={(user, details) => {
          // A pointer pick leaves focus where it was; a key pick moves it to
          // the profile heading.
          const event = details.event as MouseEvent | undefined
          if (user) openProfile(user.username, (event?.detail ?? 0) > 0)
        }}
      >
        <div ref={anchorRef}>
          <ComboboxInput
            showTrigger={false}
            // Without preflight the input keeps the browser's font.
            className="w-full font-sans"
            name="q"
            aria-label={t('userSearch.label')}
            // The hint lives in the placeholder, since nothing opens until typing.
            placeholder={t('userSearch.hint')}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="search"
            aria-invalid={isInvalid || undefined}
            onFocus={() => setIsOpen(true)}
          >
            <InputGroupAddon>
              <Search aria-hidden="true" />
            </InputGroupAddon>
            {value ? (
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  variant="ghost"
                  size="icon-xs"
                  // Without preflight a button keeps the browser's grey fill.
                  className="cursor-pointer bg-transparent"
                  aria-label={t('searchInput.clear')}
                  onClick={() => {
                    setValue('')
                    resetDebounce()
                    // Back to the input, ready for a new search.
                    anchorRef.current
                      ?.querySelector<HTMLInputElement>('[role=combobox]')
                      ?.focus()
                  }}
                >
                  <X aria-hidden="true" />
                </InputGroupButton>
              </InputGroupAddon>
            ) : null}
          </ComboboxInput>
        </div>
        {isInvalid ? (
          <p role="alert" className="m-0 mt-1 text-xs text-destructive">
            {t('userSearch.invalid')}
          </p>
        ) : null}
        <ComboboxContent anchor={anchorRef}>
          {!isValid ? (
            <div className="flex items-center gap-2 px-2 py-1.5 text-sm text-muted-foreground">
              <Search aria-hidden="true" className="size-4 shrink-0" />
              <p className="m-0">{t('userSearch.hint')}</p>
            </div>
          ) : isLoading ? (
            <OptionSkeletons />
          ) : suggestions.isError && matches.length === 0 ? (
            <p className={NOTE} aria-hidden="true">
              {message}
            </p>
          ) : (
            <ComboboxEmpty className="flex-col items-center gap-1 px-4 py-6">
              <UserSearch aria-hidden="true" className="mb-1 size-5" />
              <span className="font-medium text-foreground">
                {t('userSearch.empty', { query: q })}
              </span>
              <span>{emptyHint}</span>
            </ComboboxEmpty>
          )}
          <ComboboxList aria-label={t('userSearch.suggestions')}>
            {(user: UserSearchItem) => (
              <ComboboxItem
                key={user.username}
                value={user}
                className="cursor-pointer px-2 py-1.5"
              >
                <UserOption user={user} query={q} />
              </ComboboxItem>
            )}
          </ComboboxList>
          {matches.length > 0 && suggestions.hasNextPage ? (
            <div ref={sentinelRef} className="px-1 pb-1">
              {isAutomatic && !suggestions.isFetchNextPageError ? (
                suggestions.isFetchingNextPage ? (
                  <OptionSkeletons />
                ) : null
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full cursor-pointer bg-transparent font-sans"
                  aria-busy={suggestions.isFetchingNextPage || undefined}
                  disabled={suggestions.isFetchingNextPage}
                  onClick={loadMore}
                >
                  {t(
                    suggestions.isFetchNextPageError
                      ? 'common.retry'
                      : 'userSearch.loadMore',
                  )}
                </Button>
              )}
            </div>
          ) : null}
        </ComboboxContent>
      </Combobox>
      <span className="visually-hidden" role="status">
        {showSuggestions && !isDebouncing ? announcement : null}
      </span>
    </form>
  )
}
