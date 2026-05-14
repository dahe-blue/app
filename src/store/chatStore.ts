import { create } from 'zustand'
import { mockChats } from '../mock/chats'
import { mockMessages } from '../mock/messages'
import type { Chat, Message } from '../types'

interface ChatState {
  chats: Chat[]
  messages: Record<string, Message[]>
  sendMessage: (chatId: string, content: string) => void
  markAsRead: (chatId: string) => void
}

const formatNow = () => {
  const now = new Date()
  return now.toTimeString().slice(0, 5)
}

export const useChatStore = create<ChatState>((set) => ({
  chats: mockChats,
  messages: mockMessages,
  sendMessage: (chatId, content) => {
    const trimmed = content.trim()
    if (!trimmed) return

    const selfMessage: Message = {
      id: `${chatId}-self-${Date.now()}`,
      chatId,
      sender: 'self',
      content: trimmed,
      time: formatNow(),
    }

    set((state) => ({
      messages: {
        ...state.messages,
        [chatId]: [...(state.messages[chatId] ?? []), selfMessage],
      },
      chats: state.chats.map((chat) =>
        chat.id === chatId ? { ...chat, lastMessage: trimmed, lastTime: selfMessage.time } : chat,
      ),
    }))

    setTimeout(() => {
      const reply: Message = {
        id: `${chatId}-other-${Date.now()}`,
        chatId,
        sender: 'other',
        content: '收到～',
        time: formatNow(),
      }

      set((state) => ({
        messages: {
          ...state.messages,
          [chatId]: [...(state.messages[chatId] ?? []), reply],
        },
        chats: state.chats.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                lastMessage: reply.content,
                lastTime: reply.time,
                unreadCount: chat.unreadCount + 1,
              }
            : chat,
        ),
      }))
    }, 1000)
  },
  markAsRead: (chatId) => {
    set((state) => ({
      chats: state.chats.map((chat) => (chat.id === chatId ? { ...chat, unreadCount: 0 } : chat)),
    }))
  },
}))
