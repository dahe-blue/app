import type { Chat } from '../types'

export const mockChats: Chat[] = [
  {
    id: 'file-helper',
    name: '文件传输助手',
    lastMessage: '你收到一份文件《产品方案.pdf》',
    lastTime: '09:20',
    unreadCount: 1,
    avatarText: '传',
  },
  {
    id: 'zhangwei',
    name: '张伟',
    lastMessage: '今晚一起吃火锅吗？',
    lastTime: '08:45',
    unreadCount: 2,
    avatarText: '张',
  },
  {
    id: 'lina',
    name: '李娜',
    lastMessage: '我把会议纪要发你啦',
    lastTime: '昨天',
    unreadCount: 0,
    avatarText: '李',
  },
  {
    id: 'product-group',
    name: '产品交流群',
    lastMessage: '王磊：需求评审改到下午三点',
    lastTime: '昨天',
    unreadCount: 5,
    avatarText: '群',
  },
  {
    id: 'subscriptions',
    name: '订阅号',
    lastMessage: '[2条] 你关注的公众号更新了',
    lastTime: '周二',
    unreadCount: 3,
    avatarText: '订',
  },
  {
    id: 'family',
    name: '幸福一家人',
    lastMessage: '妈妈：周末记得回家吃饭',
    lastTime: '周一',
    unreadCount: 0,
    avatarText: '家',
  },
]
