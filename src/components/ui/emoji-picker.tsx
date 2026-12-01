import { cn } from 'cn'
import {
  EmojiPicker as EmojiPickerPrimitive,
  type EmojiPickerListCategoryHeaderProps,
  type EmojiPickerListEmojiProps,
  type EmojiPickerListRowProps,
} from 'frimousse'
import { Loader2, Search } from 'lucide-react'
import type * as React from 'react'

// An emoji picker built on frimousse, styled like the other shadcn parts:
// a search box, then emoji by category. frimousse fetches the emoji data
// from a CDN the first time it opens.

function EmojiPicker({
  className,
  ...props
}: React.ComponentProps<typeof EmojiPickerPrimitive.Root>) {
  return (
    <EmojiPickerPrimitive.Root
      data-slot="emoji-picker"
      className={cn(
        // As tall as its content, up to 20rem; a short search result shrinks it.
        'isolate flex max-h-80 w-fit flex-col bg-popover text-popover-foreground',
        className,
      )}
      {...props}
    />
  )
}

function EmojiPickerSearch({
  className,
  ...props
}: React.ComponentProps<typeof EmojiPickerPrimitive.Search>) {
  return (
    <div
      data-slot="emoji-picker-search"
      className="relative m-2 mb-1 flex items-center"
    >
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-2.5 size-4 text-muted-foreground"
      />
      <EmojiPickerPrimitive.Search
        className={cn(
          'h-8 w-full rounded-lg border border-input [&::-webkit-search-cancel-button]:hidden bg-transparent pr-2.5 pl-8 font-sans text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30',
          className,
        )}
        {...props}
      />
    </div>
  )
}

function EmojiPickerRow({ children, ...props }: EmojiPickerListRowProps) {
  return (
    <div data-slot="emoji-picker-row" className="scroll-my-1 px-1" {...props}>
      {children}
    </div>
  )
}

function EmojiPickerEmoji({
  emoji,
  className,
  ...props
}: EmojiPickerListEmojiProps) {
  return (
    <button
      data-slot="emoji-picker-emoji"
      // Without preflight a button keeps the browser's grey fill and border.
      className={cn(
        'flex size-8 cursor-pointer items-center justify-center rounded-md border-0 bg-transparent p-0 text-lg data-active:bg-accent',
        className,
      )}
      {...props}
    >
      {emoji.emoji}
    </button>
  )
}

function EmojiPickerCategoryHeader({
  category,
  ...props
}: EmojiPickerListCategoryHeaderProps) {
  return (
    <div
      data-slot="emoji-picker-category-header"
      className="bg-popover px-3 pt-2 pb-1 text-xs font-medium text-muted-foreground"
      {...props}
    >
      {category.label}
    </div>
  )
}

function EmojiPickerContent({
  className,
  loadingLabel,
  emptyLabel,
  ...props
}: React.ComponentProps<typeof EmojiPickerPrimitive.Viewport> & {
  loadingLabel: string
  emptyLabel: string
}) {
  return (
    <EmojiPickerPrimitive.Viewport
      data-slot="emoji-picker-viewport"
      // No scrollbar: the browser's own has arrow buttons that clash with the
      // panel, and the list still scrolls by wheel, touch and keyboard.
      className={cn(
        'relative min-h-0 flex-auto outline-hidden [scrollbar-width:none]',
        className,
      )}
      {...props}
    >
      <EmojiPickerPrimitive.Loading className="flex items-center justify-center py-6 text-muted-foreground">
        <Loader2 aria-label={loadingLabel} className="size-4 animate-spin" />
      </EmojiPickerPrimitive.Loading>
      <EmojiPickerPrimitive.Empty className="flex items-center justify-center py-6 text-sm text-muted-foreground">
        {emptyLabel}
      </EmojiPickerPrimitive.Empty>
      <EmojiPickerPrimitive.List
        className="pb-1 select-none"
        components={{
          Row: EmojiPickerRow,
          Emoji: EmojiPickerEmoji,
          CategoryHeader: EmojiPickerCategoryHeader,
        }}
      />
    </EmojiPickerPrimitive.Viewport>
  )
}

export { EmojiPicker, EmojiPickerContent, EmojiPickerSearch }
