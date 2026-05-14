import { Link } from 'react-router-dom'
import { Avatar } from './Avatar'
import type { Chat } from '../types'

interface ChatListItemProps {
  chat: Chat
}

export function ChatListItem({ chat }: ChatListItemProps) {
  return (
    <Link to={`/chats/${chat.id}`} className="flex items-center gap-3 border-b border-gray-100 bg-white px-3 py-2.5">
      <Avatar src={chat.avatar} text={chat.avatarText} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between">
          <p className="truncate text-sm text-[#191919]">{chat.name}</p>
          <span className="text-xs text-gray-400">{chat.lastTime}</span>
        </div>
        <div className="mt-1 flex items-center justify-between gap-2">
          <p className="truncate text-xs text-gray-500">{chat.lastMessage}</p>
          {chat.unreadCount > 0 ? (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] text-white">
              {chat.unreadCount}
            </span>
          ) : null}
        </div>
      </div>
    </Link>
  )
}
