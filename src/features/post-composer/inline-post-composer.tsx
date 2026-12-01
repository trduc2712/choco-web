import { Image, Loader2, Send, SmilePlus } from 'lucide-react'
import { useId, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import {
  EmojiPicker,
  EmojiPickerContent,
  EmojiPickerSearch,
} from '@/components/ui/emoji-picker'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Textarea } from '@/components/ui/textarea'

const POST_MAX_LENGTH = 500

type InlinePostComposerProps = {
  onPost: (body: string) => Promise<unknown>
  // A suspended viewer reads the timeline but cannot post.
  isReadOnly?: boolean
}

// The emoji data comes in these languages; Vietnamese has none, so it uses
// English names.
const EMOJI_LOCALES = ['en', 'ja'] as const
function emojiLocale(language: string | undefined) {
  return EMOJI_LOCALES.find((locale) => locale === language) ?? 'en'
}

// Icon buttons in the action row. Without preflight a button keeps the
// browser's grey fill, so it is cleared.
const ICON_BUTTON = 'cursor-pointer bg-transparent text-muted-foreground'
// Text buttons at the end of the row: just the words, no fill.
const TEXT_BUTTON =
  'h-7 cursor-pointer bg-transparent px-1.5 font-sans font-medium'

// The composer at the top of the feed, written more than posted: large serif
// text with no box around it, then photo and emoji on the left and, once there
// is text, the count, Discard and Publish.
export function InlinePostComposer({
  onPost,
  isReadOnly = false,
}: InlinePostComposerProps) {
  const { t, i18n } = useTranslation()
  const errorId = useId()
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [value, setValue] = useState('')
  const [isPosting, setIsPosting] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [isEmojiOpen, setIsEmojiOpen] = useState(false)
  const body = value.trim()
  // Match the API's UTF-16 length check.
  const isOverLimit = body.length > POST_MAX_LENGTH
  const canPost = body.length > 0 && !isOverLimit && !isPosting && !isReadOnly

  async function submit() {
    if (!canPost) return
    setIsPosting(true)
    setHasError(false)
    try {
      await onPost(body)
      setValue('')
    } catch {
      setHasError(true)
    } finally {
      setIsPosting(false)
    }
  }

  function discard() {
    setValue('')
    setHasError(false)
    textareaRef.current?.focus()
  }

  // Puts the emoji where the caret was, then hands focus back with the caret
  // just after it.
  function insertEmoji(emoji: string) {
    const textarea = textareaRef.current
    const start = textarea?.selectionStart ?? value.length
    const end = textarea?.selectionEnd ?? value.length
    setValue(value.slice(0, start) + emoji + value.slice(end))
    setHasError(false)
    setIsEmojiOpen(false)
    requestAnimationFrame(() => {
      textarea?.focus()
      textarea?.setSelectionRange(start + emoji.length, start + emoji.length)
    })
  }

  return (
    <form
      className="border-b border-border px-4 pt-3 pb-2"
      onSubmit={(event) => {
        event.preventDefault()
        void submit()
      }}
    >
      <Textarea
        ref={textareaRef}
        rows={1}
        value={value}
        aria-label={t('postComposer.body')}
        aria-invalid={isOverLimit || undefined}
        aria-describedby={isOverLimit || hasError ? errorId : undefined}
        placeholder={
          isReadOnly
            ? t('postComposer.suspended')
            : t('postComposer.writePlaceholder')
        }
        readOnly={isPosting}
        disabled={isReadOnly}
        // No border or fill of its own; the text is set in Computer Modern
        // like posts in the feed.
        className="min-h-9 resize-none rounded-none border-0 bg-transparent p-0 font-['Latin_Modern',serif] text-xl! leading-snug shadow-none focus-visible:ring-0 disabled:bg-transparent disabled:font-sans disabled:text-base! disabled:opacity-100 aria-invalid:ring-0 read-only:opacity-55 dark:bg-transparent dark:disabled:bg-transparent"
        onChange={(event) => {
          setValue(event.target.value)
          setHasError(false)
        }}
      />
      {isOverLimit || hasError ? (
        <p
          id={errorId}
          role="alert"
          className="m-0 mt-1 text-xs text-destructive"
        >
          {isOverLimit
            ? t('postComposer.tooLong', { limit: POST_MAX_LENGTH })
            : t('postComposer.publishError')}
        </p>
      ) : null}
      <div className="mt-2 flex items-center gap-1">
        {/* The API takes no images yet, so the button does nothing for now. */}
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          disabled={isReadOnly || isPosting}
          aria-label={t('postComposer.addPhoto')}
          title={t('postComposer.addPhoto')}
          className={ICON_BUTTON}
        >
          <Image aria-hidden="true" />
        </Button>
        <Popover open={isEmojiOpen} onOpenChange={setIsEmojiOpen}>
          <PopoverTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                disabled={isReadOnly || isPosting}
                aria-label={t('postComposer.addEmoji')}
                title={t('postComposer.addEmoji')}
                className={ICON_BUTTON}
              />
            }
          >
            <SmilePlus aria-hidden="true" />
          </PopoverTrigger>
          {/* overflow-hidden keeps the picker inside the rounded corners. */}
          <PopoverContent align="start" className="w-fit overflow-hidden p-0">
            <EmojiPicker
              locale={emojiLocale(i18n.resolvedLanguage)}
              columns={8}
              onEmojiSelect={({ emoji }) => insertEmoji(emoji)}
            >
              <EmojiPickerSearch
                placeholder={t('postComposer.emojiSearch')}
                aria-label={t('postComposer.emojiSearch')}
              />
              <EmojiPickerContent
                loadingLabel={t('postComposer.emojiLoading')}
                emptyLabel={t('postComposer.emojiEmpty')}
              />
            </EmojiPicker>
          </PopoverContent>
        </Popover>
        {isPosting ? (
          <span className="ml-auto flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Loader2 aria-hidden="true" className="size-3.5 animate-spin" />
            {t('postComposer.publishing')}
          </span>
        ) : value ? (
          <div className="ml-auto flex items-center gap-2">
            <span
              className={
                isOverLimit
                  ? 'text-xs text-destructive'
                  : 'text-xs text-muted-foreground'
              }
            >
              {t('postComposer.count', {
                count: body.length,
                limit: POST_MAX_LENGTH,
              })}
            </span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className={`${TEXT_BUTTON} text-muted-foreground`}
              onClick={discard}
            >
              {t('postComposer.discard')}
            </Button>
            <Button
              type="submit"
              variant="ghost"
              size="sm"
              disabled={!canPost}
              className={`${TEXT_BUTTON} text-foreground`}
            >
              {t('postComposer.publish')}
              <Send aria-hidden="true" />
            </Button>
          </div>
        ) : null}
      </div>
    </form>
  )
}
