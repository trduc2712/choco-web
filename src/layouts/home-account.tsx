import { useClerk, useUser } from '@clerk/react'
import {
  Ban,
  ChevronsUpDown,
  Languages,
  LogOut,
  MessageSquarePlus,
  MessagesSquare,
  Settings,
  Shield,
  SunMoon,
  User,
} from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  ADMIN_PATH,
  BLOCKED_USERS_PATH,
  MY_FEEDBACK_PATH,
  SIGN_IN_PATH,
  userProfilePath,
} from '@/constants/routes'
import { ADMIN_PERMISSIONS } from '@/features/admin'
import {
  useMyAvatarUrl,
  usePermissions,
  useSuspension,
} from '@/features/current-user'
import { FeedbackDialog } from '@/features/feedback'
import { useLanguageSubmenuItem } from '@/features/language'
import { useThemeSubmenuItem } from '@/features/theme'

type ChoiceItem = ReturnType<typeof useThemeSubmenuItem>['submenu'][number]

// A submenu where one choice is checked, such as the theme or the language.
function ChoiceSubmenu({
  icon,
  label,
  items,
}: {
  icon: React.ReactNode
  label: string
  items: ChoiceItem[]
}) {
  return (
    <DropdownMenuSub>
      <DropdownMenuSubTrigger>
        {icon}
        {label}
      </DropdownMenuSubTrigger>
      <DropdownMenuSubContent className="min-w-36">
        <DropdownMenuRadioGroup
          value={items.find((item) => item.isChecked)?.id}
        >
          {items.map((item) => (
            <DropdownMenuRadioItem
              key={item.id}
              value={item.id}
              onClick={item.onSelect}
            >
              {item.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuSubContent>
    </DropdownMenuSub>
  )
}

export function HomeAccount() {
  const { t } = useTranslation()
  const { user } = useUser()
  const { redirectToUserProfile, signOut } = useClerk()
  const navigate = useNavigate()
  const { canAny } = usePermissions()
  const { isSuspended } = useSuspension()
  const avatarUrl = useMyAvatarUrl()
  const theme = useThemeSubmenuItem()
  const language = useLanguageSubmenuItem()
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false)

  if (!user) return null

  const { username } = user
  const accountLabel = t('auth.accountMenu.label')
  const name = user.fullName?.trim() || username || accountLabel
  const initials = name
    .split(/\s+/)
    .slice(-2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              // Without preflight a button keeps the browser's grey fill and font.
              className="h-auto w-full cursor-pointer justify-start gap-2 bg-transparent px-2 py-1.5 text-left font-sans max-xl:size-10 max-xl:justify-center max-xl:p-0"
              aria-label={accountLabel}
            />
          }
        >
          {/* In the bottom bar it sits closer to the size of the icons. */}
          <Avatar className="max-md:size-6">
            <AvatarImage src={avatarUrl} alt="" />
            <AvatarFallback className="max-md:text-[10px]">
              {initials}
            </AvatarFallback>
          </Avatar>
          <span className="flex min-w-0 flex-1 flex-col max-xl:hidden">
            <span className="truncate text-sm font-bold">{name}</span>
            {username ? (
              <span className="truncate text-xs font-normal text-muted-foreground">
                @{username}
              </span>
            ) : null}
          </span>
          <ChevronsUpDown aria-hidden="true" className="max-xl:hidden" />
        </DropdownMenuTrigger>
        <DropdownMenuContent side="top" className="w-60">
          <DropdownMenuItem
            disabled={!username}
            onClick={() => {
              if (username) void navigate(userProfilePath(username))
            }}
          >
            <User />
            {t('auth.accountMenu.viewProfile')}
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => void redirectToUserProfile()}>
            <Settings />
            {t('auth.accountMenu.manageAccount')}
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => void navigate(BLOCKED_USERS_PATH)}>
            <Ban />
            {t('blocks.title')}
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => void navigate(MY_FEEDBACK_PATH)}>
            <MessagesSquare />
            {t('feedback.mine.title')}
          </DropdownMenuItem>
          <DropdownMenuItem
            disabled={isSuspended}
            onClick={() => setIsFeedbackOpen(true)}
          >
            <MessageSquarePlus />
            {t('feedback.menuItem')}
          </DropdownMenuItem>
          {canAny(ADMIN_PERMISSIONS) ? (
            <DropdownMenuItem onClick={() => void navigate(ADMIN_PATH)}>
              <Shield />
              {t('admin.menuItem')}
            </DropdownMenuItem>
          ) : null}
          <DropdownMenuSeparator />
          <ChoiceSubmenu
            icon={<SunMoon />}
            label={theme.label}
            items={theme.submenu}
          />
          <ChoiceSubmenu
            icon={<Languages />}
            label={language.label}
            items={language.submenu}
          />
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => void signOut({ redirectUrl: SIGN_IN_PATH })}
          >
            <LogOut />
            {t('auth.accountMenu.signOut')}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <FeedbackDialog
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
      />
    </>
  )
}
