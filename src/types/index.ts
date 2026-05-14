export interface Chat {
  id: string
  name: string
  lastMessage: string
  lastTime: string
  unreadCount: number
  avatar?: string
  avatarText: string
}

export interface Message {
  id: string
  chatId: string
  sender: 'self' | 'other'
  content: string
  time: string
}

export interface Contact {
  id: string
  name: string
  initial: string
  avatarText: string
}

export interface MomentComment {
  id: string
  userName: string
  content: string
}

export interface Moment {
  id: string
  userName: string
  avatarText: string
  content: string
  images?: string[]
  time: string
  likes: string[]
  comments: MomentComment[]
}

export interface UserProfile {
  id: string
  name: string
  wechatId: string
  avatarText: string
}
