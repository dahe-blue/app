import type { Message } from '../types'

interface MessageBubbleProps {
  message: Message
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isSelf = message.sender === 'self'

  return (
    <div className={`mb-3 flex ${isSelf ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[78%] rounded-lg px-3 py-2 text-sm shadow-sm ${isSelf ? 'bg-wechat-green text-white' : 'bg-white text-[#191919]'}`}
      >
        {message.content}
      </div>
    </div>
  )
}
