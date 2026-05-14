import { create } from 'zustand'
import type { UserProfile } from '../types'

interface UserState {
  currentUser: UserProfile
}

export const useUserStore = create<UserState>(() => ({
  currentUser: {
    id: 'u1',
    name: '小蓝',
    wechatId: 'xiaolan_1024',
    avatarText: '蓝',
  },
}))
