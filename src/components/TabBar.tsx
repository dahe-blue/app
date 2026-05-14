import { Compass, MessageCircle, User, Users } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useChatStore } from '../store/chatStore'

const tabs = [
  { to: '/chats', label: '微信', icon: MessageCircle },
  { to: '/contacts', label: '通讯录', icon: Users },
  { to: '/discover', label: '发现', icon: Compass },
  { to: '/me', label: '我', icon: User },
]

export function TabBar() {
  const totalUnread = useChatStore((state) => state.chats.reduce((sum, chat) => sum + chat.unreadCount, 0))

  return (
    <nav className="fixed bottom-0 z-30 w-full max-w-[420px] border-t border-gray-200 bg-white">
      <ul className="flex h-14 items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <li key={tab.to}>
              <NavLink to={tab.to} className="relative flex min-w-16 flex-col items-center justify-center gap-0.5 text-xs">
                {({ isActive }) => (
                  <>
                    <Icon size={20} className={isActive ? 'text-wechat-green' : 'text-[#7F7F7F]'} />
                    <span className={isActive ? 'text-wechat-green' : 'text-[#7F7F7F]'}>{tab.label}</span>
                    {tab.to === '/chats' && totalUnread > 0 ? (
                      <span className="absolute right-3 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] text-white">
                        {totalUnread > 99 ? '99+' : totalUnread}
                      </span>
                    ) : null}
                  </>
                )}
              </NavLink>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
