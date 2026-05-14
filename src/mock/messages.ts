import type { Message } from '../types'

export const mockMessages: Record<string, Message[]> = {
  'file-helper': [
    { id: 'm1', chatId: 'file-helper', sender: 'other', content: '早上好，以下是你要的文件。', time: '09:18' },
    { id: 'm2', chatId: 'file-helper', sender: 'other', content: '你收到一份文件《产品方案.pdf》', time: '09:20' },
  ],
  zhangwei: [
    { id: 'm3', chatId: 'zhangwei', sender: 'other', content: '今天下班早吗？', time: '08:30' },
    { id: 'm4', chatId: 'zhangwei', sender: 'other', content: '今晚一起吃火锅吗？', time: '08:45' },
  ],
  lina: [
    { id: 'm5', chatId: 'lina', sender: 'self', content: '纪要辛苦啦～', time: '昨天 18:10' },
    { id: 'm6', chatId: 'lina', sender: 'other', content: '我把会议纪要发你啦', time: '昨天 18:12' },
  ],
  'product-group': [
    { id: 'm7', chatId: 'product-group', sender: 'other', content: '王磊：需求评审改到下午三点', time: '昨天 14:20' },
  ],
  subscriptions: [
    { id: 'm8', chatId: 'subscriptions', sender: 'other', content: '你关注的公众号更新了 2 条内容', time: '周二 09:00' },
  ],
  family: [
    { id: 'm9', chatId: 'family', sender: 'other', content: '妈妈：周末记得回家吃饭', time: '周一 20:20' },
  ],
}
