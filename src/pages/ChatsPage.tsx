import { Plus } from 'lucide-react'
import { ChatListItem } from '../components/ChatListItem'
import { NavBar } from '../components/NavBar'
import { useChatStore } from '../store/chatStore'

export function ChatsPage() {
  const chats = useChatStore((state) => state.chats)

  return (
    <div>
      <NavBar title="微信" right={<button type="button" className="text-[#191919]"><Plus size={18} /></button>} />
      <section>
        {chats.map((chat) => (
          <ChatListItem key={chat.id} chat={chat} />
        ))}
      </section>
    </div>
  )
}
