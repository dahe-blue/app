import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { MessageBubble } from '../components/MessageBubble'
import { NavBar } from '../components/NavBar'
import { useChatStore } from '../store/chatStore'

export function ChatDetailPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const [input, setInput] = useState('')
  const { chats, messages, sendMessage, markAsRead } = useChatStore((state) => state)
  const listRef = useRef<HTMLDivElement>(null)

  const chat = useMemo(() => chats.find((item) => item.id === id), [chats, id])
  const chatMessages = messages[id] ?? []

  useEffect(() => {
    if (id) markAsRead(id)
  }, [id, markAsRead])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [chatMessages.length])

  if (!chat) {
    return (
      <div>
        <NavBar
          title="聊天"
          left={
            <button type="button" onClick={() => navigate(-1)}>
              <ArrowLeft size={18} />
            </button>
          }
        />
        <p className="p-4 text-sm text-gray-500">会话不存在</p>
      </div>
    )
  }

  const handleSend = () => {
    if (!input.trim()) return
    sendMessage(id, input)
    setInput('')
  }

  return (
    <div className="flex min-h-[calc(100vh-1.5rem)] flex-col bg-[#EDEDED]">
      <NavBar
        title={chat.name}
        left={
          <button type="button" onClick={() => navigate(-1)}>
            <ArrowLeft size={18} />
          </button>
        }
      />
      <div ref={listRef} className="flex-1 overflow-y-auto px-3 py-4">
        {chatMessages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
      </div>
      <div className="flex items-center gap-2 border-t border-gray-200 bg-[#f7f7f7] p-2">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') handleSend()
          }}
          className="h-9 flex-1 rounded-md border border-gray-300 bg-white px-3 text-sm outline-none focus:border-wechat-green"
          placeholder="请输入消息"
        />
        <button
          type="button"
          onClick={handleSend}
          className="h-9 rounded-md bg-wechat-green px-3 text-sm text-white disabled:opacity-50"
          disabled={!input.trim()}
        >
          发送
        </button>
      </div>
    </div>
  )
}
